import { motion } from 'framer-motion'
import { Zap, MessageCircle, Users, Calendar, MapPin, CheckCircle2, ArrowRight } from 'lucide-react'
import { Link } from 'react-router-dom'
import PhoneSimulator from '../components/PhoneSimulator'
import { BotStudioBackground } from '../components/Backgrounds'

const pageTransition = {
  initial: { opacity: 0, y: 20 },
  animate: { opacity: 1, y: 0, transition: { duration: 0.5, ease: 'easeOut' } },
  exit: { opacity: 0, y: -10, transition: { duration: 0.3 } },
}

const FEATURES = [
  {
    icon: MessageCircle,
    title: 'Instant Digital Invitations',
    desc: 'Send beautifully branded invitations directly through Telegram. No printing costs, instant delivery to every guest.',
    color: '#6366f1',
  },
  {
    icon: Users,
    title: 'Live RSVP Tracking',
    desc: 'Real-time attendance counter. Know exactly who is coming before the event with instant confirmations.',
    color: '#22c55e',
  },
  {
    icon: Calendar,
    title: 'Full Event Schedule',
    desc: 'Deliver the complete program, dress code, ceremony order — all accessible inside the chat, always.',
    color: '#14b8a6',
  },
  {
    icon: MapPin,
    title: 'Venue & Map Coordinates',
    desc: 'Embedded GPS coordinates so guests never get lost. One tap to navigate directly to your venue.',
    color: '#f59e0b',
  },
]

const PROCESS_STEPS = [
  { step: '01', title: 'Brief & Design', desc: 'Share your event details, theme, and guest list. We design the bot experience.' },
  { step: '02', title: 'Bot Development', desc: 'Custom-coded Telegram bot built with your branding, messages, and interactive features.' },
  { step: '03', title: 'Guest Onboarding', desc: 'Single invite link shared with all guests. They join and interact instantly.' },
  { step: '04', title: 'Live on Event Day', desc: 'Real-time updates, reminders, and post-event thank-you messages — fully automated.' },
]

export default function BotStudio() {
  return (
    <motion.div {...pageTransition} className="min-h-screen">
      <BotStudioBackground />
      {/* HERO */}
      <section className="relative pt-32 pb-16 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
        <div className="text-center mb-12">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-lime-glow/10 border border-lime-glow/25 mb-8"
          >
            <Zap size={12} className="text-lime-glow" />
            <span className="text-xs font-mono text-lime-glow/90 tracking-wider">TELEGRAM EVENT AUTOMATION STUDIO</span>
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="font-display font-bold text-4xl sm:text-5xl lg:text-6xl text-white mb-4 leading-tight"
          >
            <span className="text-gradient-lime">Say goodbye to paper</span> invitations.
          </motion.h1>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.15 }}
            className="text-white/40 text-base mb-2 font-mono"
          >
            "Do you know that physical call-cards are becoming obsolete?"
          </motion.p>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="text-white/55 text-lg sm:text-xl leading-relaxed max-w-2xl mx-auto mt-6"
          >
            Custom-coded Telegram bots are revolutionizing how Ethiopians celebrate weddings, graduations, and corporate milestones. No paper. No printing. Just elegant, instant, digital connection.
          </motion.p>
        </div>

        {/* Interactive Phone Simulator */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3, duration: 0.6 }}
          className="flex justify-center"
        >
          <PhoneSimulator />
        </motion.div>
      </section>

      {/* FEATURES */}
      <section className="px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto py-12">
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          className="section-label text-center mb-4"
        >
          What's Included
        </motion.div>
        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="font-display font-bold text-3xl text-center text-white mb-10"
        >
          Everything Your Event Needs
        </motion.h2>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {FEATURES.map(({ icon: Icon, title, desc, color }, i) => (
            <motion.div
              key={title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.08 }}
              className="glass-card-hover p-6"
            >
              <div
                className="w-11 h-11 rounded-xl flex items-center justify-center mb-4"
                style={{ background: `${color}18`, border: `1px solid ${color}35` }}
              >
                <Icon size={20} style={{ color }} />
              </div>
              <h3 className="font-display font-semibold text-white text-sm mb-2">{title}</h3>
              <p className="text-white/45 text-sm leading-relaxed">{desc}</p>
            </motion.div>
          ))}
        </div>
      </section>

      {/* PROCESS */}
      <section className="px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto py-12">
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          className="section-label text-center mb-4"
        >
          How It Works
        </motion.div>
        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="font-display font-bold text-3xl text-center text-white mb-10"
        >
          From Idea to Live Bot in Days
        </motion.h2>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {PROCESS_STEPS.map(({ step, title, desc }, i) => (
            <motion.div
              key={step}
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              className="relative glass-card p-6"
            >
              {i < PROCESS_STEPS.length - 1 && (
                <div className="absolute top-10 -right-3 w-6 hidden lg:flex items-center justify-center z-10">
                  <ArrowRight size={14} className="text-white/20" />
                </div>
              )}
              <span className="font-mono font-bold text-3xl text-indigo-electric/30 leading-none block mb-3">{step}</span>
              <h3 className="font-display font-semibold text-white text-sm mb-2">{title}</h3>
              <p className="text-white/45 text-sm leading-relaxed">{desc}</p>
            </motion.div>
          ))}
        </div>
      </section>

      {/* TESTIMONIAL-STYLE CALLOUT */}
      <section className="px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto py-8 pb-16">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="glass-card border border-lime-glow/20 p-8 sm:p-10 flex flex-col sm:flex-row items-center justify-between gap-8"
        >
          <div className="flex items-start gap-4">
            <div className="w-12 h-12 rounded-xl bg-lime-glow/15 border border-lime-glow/30 flex items-center justify-center flex-shrink-0">
              <CheckCircle2 size={22} className="text-lime-glow" />
            </div>
            <div>
              <p className="text-lime-glow font-display font-semibold mb-1">Modernizing Event Workflows</p>
              <p className="text-white/55 text-sm leading-relaxed max-w-xl">
                Hundreds of Ethiopian families have already made the switch from paper call-cards to intelligent Telegram bots. Be part of the digital celebration revolution.
              </p>
            </div>
          </div>
          <Link to="/contact" className="btn-lime whitespace-nowrap flex-shrink-0">
            Order Your Bot
          </Link>
        </motion.div>
      </section>
    </motion.div>
  )
}
