import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Send, Phone, MessageCircle, MapPin, CheckCircle2, Calendar, Users, Loader2 } from 'lucide-react'
import { ContactBackground } from '../components/Backgrounds'

const pageTransition = {
  initial: { opacity: 0, y: 20 },
  animate: { opacity: 1, y: 0, transition: { duration: 0.5, ease: 'easeOut' } },
  exit: { opacity: 0, y: -10, transition: { duration: 0.3 } },
}

const SERVICE_TYPES = [
  { id: 'wedding-bot', label: '💒 Wedding Invitation Bot', desc: 'Custom Telegram bot for your wedding event' },
  { id: 'graduation-bot', label: '🎓 Graduation Bot', desc: 'Digital invitations & schedule for graduation' },
  { id: 'corporate-bot', label: '🏢 Corporate Event Bot', desc: 'Professional event automation' },
  { id: 'fullstack-web', label: '🌐 Full-Stack Web App', desc: 'End-to-end web application build' },
  { id: 'mobile-app', label: '📱 Mobile App', desc: 'Cross-platform React Native app' },
  { id: 'ml-system', label: '🤖 ML / Predictive System', desc: 'Machine learning pipeline & analytics' },
  { id: 'collaboration', label: '🤝 General Collaboration', desc: 'Open to discuss any project' },
]

const CONTACT_ITEMS = [
  { icon: Phone, label: 'Phone / WhatsApp', value: '+251 996 246 990', href: 'tel:+251996246990', color: '#22c55e' },
  { icon: Send, label: 'Telegram', value: '@jonas_wjohn', href: 'https://t.me/jonas_wjohn', color: '#6366f1' },
  { icon: MapPin, label: 'Location', value: 'Addis Ababa, Ethiopia', href: null, color: '#14b8a6' },
]

export default function Contact() {
  const [selected, setSelected] = useState(null)
  const [form, setForm] = useState({
    name: '',
    phone: '',
    telegram: '',
    eventDate: '',
    guestCount: '',
    venue: '',
    message: '',
  })
  const [submitted, setSubmitted] = useState(false)
  const [loading, setLoading] = useState(false)

  const isBotService = selected && selected.includes('bot')

  const handleSubmit = async (e) => {
    e.preventDefault()
    if (!selected) return
    setLoading(true)

    try {
      const subject = encodeURIComponent(`New Inquiry: ${SERVICE_TYPES.find(s => s.id === selected)?.label}`)
      const body = encodeURIComponent(`Service: ${SERVICE_TYPES.find(s => s.id === selected)?.label}
Name: ${form.name}
Phone: ${form.phone}
Telegram: ${form.telegram || 'N/A'}

--- Event Details ---
Date: ${form.eventDate || 'N/A'}
Guests: ${form.guestCount || 'N/A'}
Venue: ${form.venue || 'N/A'}

--- Message ---
${form.message}`)

      // Ensure this email is correct for your business
      const targetEmail = "hello@yonas-portal.com"
      const mailtoLink = `mailto:${targetEmail}?subject=${subject}&body=${body}`

      // Open the user's native email client
      window.location.href = mailtoLink
      
      setSubmitted(true)
    } catch (error) {
      console.error(error)
      alert('An error occurred while sending the message.')
    } finally {
      setLoading(false)
    }
  }

  const handleChange = (field) => (e) => {
    setForm(prev => ({ ...prev, [field]: e.target.value }))
  }

  return (
    <motion.div {...pageTransition} className="min-h-screen">
      <ContactBackground />
      {/* HERO */}
      <section className="relative pt-32 pb-12 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
        <div className="text-center mb-12">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-lime-glow/10 border border-lime-glow/25 mb-8"
          >
            <span className="w-2 h-2 rounded-full bg-lime-glow animate-pulse" />
            <span className="text-xs font-mono text-lime-glow/90 tracking-wider">BOOKING & CONTACT PORTAL</span>
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="font-display font-bold text-4xl sm:text-5xl lg:text-6xl text-white mb-6 leading-tight"
          >
            Start a{' '}
            <span className="text-gradient-lime">Conversation</span>
          </motion.h1>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="text-white/55 text-lg leading-relaxed max-w-xl mx-auto"
          >
            Whether you need a custom event bot or a full engineering solution — describe your project and I'll get back to you within 24 hours.
          </motion.p>
        </div>
      </section>

      <section className="px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto pb-20">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-10">
          {/* CONTACT SIDEBAR */}
          <div className="space-y-5">
            {/* Quick contact */}
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.3 }}
              className="glass-card p-6"
            >
              <h3 className="font-display font-bold text-white text-sm mb-5">Reach Me Directly</h3>
              <div className="space-y-4">
                {CONTACT_ITEMS.map(({ icon: Icon, label, value, href, color }) => (
                  <div key={label} className="flex items-center gap-3">
                    <div
                      className="w-9 h-9 rounded-xl flex items-center justify-center flex-shrink-0"
                      style={{ background: `${color}15`, border: `1px solid ${color}30` }}
                    >
                      <Icon size={15} style={{ color }} />
                    </div>
                    <div>
                      <p className="text-white/35 text-xs font-mono">{label}</p>
                      {href ? (
                        <a href={href} className="text-white/80 text-sm hover:text-white transition-colors">{value}</a>
                      ) : (
                        <p className="text-white/80 text-sm">{value}</p>
                      )}
                    </div>
                  </div>
                ))}
              </div>

              <div className="mt-5 pt-5 border-t border-white/[0.06]">
                <div className="flex items-center gap-2">
                  <span className="w-2 h-2 rounded-full bg-lime-glow animate-pulse" />
                  <span className="text-lime-glow text-xs font-mono">Available for new projects</span>
                </div>
                <p className="text-white/30 text-xs mt-1 font-mono">Response within 24 hours</p>
              </div>
            </motion.div>

            {/* Telegram CTA */}
            <motion.a
              href="https://t.me/jonas_wjohn"
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.4 }}
              className="glass-card p-5 flex items-center gap-4 border border-indigo-electric/25 hover:border-indigo-electric/50 transition-all duration-300 hover:shadow-[0_0_20px_rgba(99,102,241,0.15)] block group"
            >
              <div className="w-11 h-11 rounded-xl bg-indigo-electric/20 border border-indigo-electric/30 flex items-center justify-center flex-shrink-0 group-hover:scale-110 transition-transform duration-200">
                <Send size={18} className="text-indigo-electric" />
              </div>
              <div>
                <p className="font-display font-semibold text-white text-sm">Message on Telegram</p>
                <p className="text-white/40 text-xs mt-0.5">Fastest response · @jonas_wjohn</p>
              </div>
            </motion.a>

            {/* Info note */}
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.5 }}
              className="glass-card p-5 border border-teal-cyber/20"
            >
              <p className="text-white/40 text-xs leading-relaxed">
                For event bots: please have your event date, approximate guest count, and venue location ready. This helps me give you an accurate quote and timeline.
              </p>
            </motion.div>
          </div>

          {/* INQUIRY FORM */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.25 }}
            className="lg:col-span-2"
          >
            <AnimatePresence mode="wait">
              {submitted ? (
                <motion.div
                  key="success"
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  className="glass-card p-12 text-center flex flex-col items-center gap-5 border border-lime-glow/30 shadow-[0_0_40px_rgba(34,197,94,0.1)]"
                >
                  <motion.div
                    initial={{ scale: 0 }}
                    animate={{ scale: 1 }}
                    transition={{ type: 'spring', stiffness: 300, damping: 20, delay: 0.2 }}
                    className="w-20 h-20 rounded-full bg-lime-glow/20 border border-lime-glow/40 flex items-center justify-center"
                  >
                    <CheckCircle2 size={36} className="text-lime-glow" />
                  </motion.div>
                  <div>
                    <h3 className="font-display font-bold text-white text-2xl mb-2">Inquiry Received!</h3>
                    <p className="text-white/55 leading-relaxed max-w-md">
                      Thank you for reaching out. I'll review your project details and respond within 24 hours — usually much sooner via Telegram.
                    </p>
                  </div>
                  <div className="flex flex-col sm:flex-row gap-3 mt-2">
                    <a href="https://t.me/jonas_wjohn" className="btn-primary flex items-center gap-2">
                      <Send size={15} />
                      Follow up on Telegram
                    </a>
                    <button onClick={() => { setSubmitted(false); setSelected(null); setForm({ name:'',phone:'',telegram:'',eventDate:'',guestCount:'',venue:'',message:'' }) }} className="btn-secondary">
                      Submit Another
                    </button>
                  </div>
                </motion.div>
              ) : (
                <motion.form
                  key="form"
                  onSubmit={handleSubmit}
                  className="glass-card p-7 sm:p-9 space-y-7"
                >
                  {/* Service selector */}
                  <div>
                    <label className="section-label mb-4 block">What do you need?</label>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                      {SERVICE_TYPES.map(({ id, label, desc }) => (
                        <button
                          type="button"
                          key={id}
                          onClick={() => setSelected(id)}
                          className={`text-left p-3.5 rounded-xl border transition-all duration-200 ${
                            selected === id
                              ? 'bg-indigo-electric/15 border-indigo-electric/50 shadow-[0_0_12px_rgba(99,102,241,0.2)]'
                              : 'bg-white/[0.03] border-white/[0.07] hover:bg-white/[0.06] hover:border-white/[0.15]'
                          }`}
                        >
                          <p className={`font-display font-semibold text-sm ${selected === id ? 'text-white' : 'text-white/70'}`}>{label}</p>
                          <p className="text-white/35 text-xs mt-0.5">{desc}</p>
                        </button>
                      ))}
                    </div>
                  </div>

                  {/* Personal info */}
                  <div>
                    <label className="section-label mb-4 block">Your Details</label>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <div>
                        <label className="text-white/50 text-xs font-mono mb-1.5 block">Full Name *</label>
                        <input
                          type="text"
                          required
                          className="form-input"
                          placeholder="Your name"
                          value={form.name}
                          onChange={handleChange('name')}
                        />
                      </div>
                      <div>
                        <label className="text-white/50 text-xs font-mono mb-1.5 block">Phone Number *</label>
                        <input
                          type="tel"
                          required
                          className="form-input"
                          placeholder="+251 9xx xxx xxx"
                          value={form.phone}
                          onChange={handleChange('phone')}
                        />
                      </div>
                      <div className="sm:col-span-2">
                        <label className="text-white/50 text-xs font-mono mb-1.5 block">Telegram Handle</label>
                        <input
                          type="text"
                          className="form-input"
                          placeholder="@your_telegram"
                          value={form.telegram}
                          onChange={handleChange('telegram')}
                        />
                      </div>
                    </div>
                  </div>

                  {/* Event-specific fields */}
                  <AnimatePresence>
                    {isBotService && (
                      <motion.div
                        initial={{ opacity: 0, height: 0 }}
                        animate={{ opacity: 1, height: 'auto' }}
                        exit={{ opacity: 0, height: 0 }}
                        transition={{ duration: 0.3 }}
                        className="overflow-hidden"
                      >
                        <label className="section-label mb-4 block">Event Details</label>
                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                          <div>
                            <label className="text-white/50 text-xs font-mono mb-1.5 flex items-center gap-1.5">
                              <Calendar size={11} />
                              Event Date *
                            </label>
                            <input
                              type="date"
                              className="form-input"
                              value={form.eventDate}
                              onChange={handleChange('eventDate')}
                            />
                          </div>
                          <div>
                            <label className="text-white/50 text-xs font-mono mb-1.5 flex items-center gap-1.5">
                              <Users size={11} />
                              Expected Guests
                            </label>
                            <input
                              type="number"
                              className="form-input"
                              placeholder="e.g. 150"
                              value={form.guestCount}
                              onChange={handleChange('guestCount')}
                            />
                          </div>
                          <div className="sm:col-span-2">
                            <label className="text-white/50 text-xs font-mono mb-1.5 flex items-center gap-1.5">
                              <MapPin size={11} />
                              Venue Name & Location
                            </label>
                            <input
                              type="text"
                              className="form-input"
                              placeholder="e.g. Sheraton Addis, Grand Ballroom"
                              value={form.venue}
                              onChange={handleChange('venue')}
                            />
                          </div>
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>

                  {/* Message */}
                  <div>
                    <label className="text-white/50 text-xs font-mono mb-1.5 block">Project Description *</label>
                    <textarea
                      required
                      rows={4}
                      className="form-input resize-none"
                      placeholder="Describe your project, requirements, timeline, or any questions you have..."
                      value={form.message}
                      onChange={handleChange('message')}
                    />
                  </div>

                  {!selected && (
                    <p className="text-amber-400/70 text-xs font-mono">⚠️ Please select a service type above to continue.</p>
                  )}

                  <button
                    type="submit"
                    disabled={!selected || loading}
                    className="btn-primary w-full flex items-center justify-center gap-2 disabled:opacity-50 disabled:cursor-not-allowed disabled:hover:scale-100"
                  >
                    {loading ? (
                      <>
                        <Loader2 size={16} className="animate-spin" />
                        Sending Inquiry...
                      </>
                    ) : (
                      <>
                        <Send size={16} />
                        Send Inquiry
                      </>
                    )}
                  </button>
                </motion.form>
              )}
            </AnimatePresence>
          </motion.div>
        </div>
      </section>
    </motion.div>
  )
}
