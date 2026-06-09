import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import { ArrowRight, Zap, Code2, BarChart3, Shield, Sparkles, ChevronRight, Star } from 'lucide-react'
import { HomeBackground } from '../components/Backgrounds'

const fadeUp = {
  hidden: { opacity: 0, y: 30 },
  show: (i = 0) => ({
    opacity: 1,
    y: 0,
    transition: { duration: 0.6, ease: 'easeOut', delay: i * 0.1 },
  }),
}

const pageTransition = {
  initial: { opacity: 0, y: 20 },
  animate: { opacity: 1, y: 0, transition: { duration: 0.5, ease: 'easeOut' } },
  exit: { opacity: 0, y: -10, transition: { duration: 0.3 } },
}

const TECH_STACK = ['React', 'Node.js', 'Python', 'MongoDB', 'TensorFlow', 'Telegram API', 'Express', 'MySQL']

const TRUST_BADGES = [
  { icon: Shield, label: '100% Trusted', sub: 'Verified deliverables' },
  { icon: Sparkles, label: 'Modern Stack', sub: 'Latest frameworks' },
  { icon: Star, label: 'Full Lifecycle', sub: 'Idea to deployment' },
  { icon: Zap, label: 'Fast Delivery', sub: 'Agile workflow' },
]

export default function Home() {
  return (
    <motion.div {...pageTransition} className="min-h-screen">
      <HomeBackground />
      {/* HERO */}
      <section className="relative pt-32 pb-20 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
        {/* Decorative grid */}
        <div className="absolute inset-0 opacity-[0.03] pointer-events-none"
          style={{
            backgroundImage: 'linear-gradient(rgba(99,102,241,0.5) 1px, transparent 1px), linear-gradient(90deg, rgba(99,102,241,0.5) 1px, transparent 1px)',
            backgroundSize: '60px 60px',
          }}
        />

        <div className="relative z-10 text-center max-w-4xl mx-auto">
          <motion.div
            variants={fadeUp} initial="hidden" animate="show" custom={0}
            className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-indigo-electric/10 border border-indigo-electric/25 mb-8"
          >
            <span className="w-2 h-2 rounded-full bg-lime-glow animate-pulse" />
            <span className="text-xs font-mono text-indigo-electric/90 tracking-wider">AVAILABLE FOR HIRE · ADDIS ABABA, ET</span>
          </motion.div>

          <motion.h1
            variants={fadeUp} initial="hidden" animate="show" custom={1}
            className="font-display font-bold text-5xl sm:text-6xl lg:text-7xl leading-[1.06] mb-6"
          >
            <span className="text-white">Engineering </span>
            <span className="text-gradient-indigo">Intelligence</span>
            <br />
            <span className="text-white">Automating </span>
            <span className="text-gradient-lime">Moments</span>
          </motion.h1>

          <motion.p
            variants={fadeUp} initial="hidden" animate="show" custom={2}
            className="text-white/50 text-lg sm:text-xl leading-relaxed mb-10 max-w-2xl mx-auto"
          >
            Enterprise-grade Full Stack Engineering meets cutting-edge Event Automation.
            From ML-powered predictive systems to custom Telegram bots that modernize weddings, graduations & corporate events.
          </motion.p>

          <motion.div
            variants={fadeUp} initial="hidden" animate="show" custom={3}
            className="flex flex-wrap items-center justify-center gap-4"
          >
            <Link to="/bot-studio" className="btn-lime flex items-center gap-2">
              <Zap size={16} />
              Explore Bot Studio
            </Link>
            <Link to="/services" className="btn-secondary flex items-center gap-2">
              View Services
              <ArrowRight size={16} />
            </Link>
          </motion.div>

          {/* Floating tech stack pills */}
          <motion.div
            variants={fadeUp} initial="hidden" animate="show" custom={4}
            className="mt-14 flex flex-wrap justify-center gap-2"
          >
            {TECH_STACK.map((tech, i) => (
              <motion.span
                key={tech}
                initial={{ opacity: 0, scale: 0.8 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: 0.5 + i * 0.06 }}
                className="px-3 py-1.5 rounded-lg bg-white/[0.04] border border-white/[0.08] text-white/50 text-xs font-mono hover:bg-white/[0.08] hover:text-white/80 transition-all duration-200"
              >
                {tech}
              </motion.span>
            ))}
          </motion.div>
        </div>
      </section>

      {/* SPLIT CARD GRID */}
      <section className="px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto py-12">
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true, margin: '-100px' }}
          transition={{ duration: 0.5 }}
          className="section-label text-center mb-4"
        >
          Choose Your Focus
        </motion.div>
        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="font-display font-bold text-3xl sm:text-4xl text-center text-white mb-12"
        >
          Two Worlds. One Builder.
        </motion.h2>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {/* Card 1 - Engineering */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <Link
              to="/services"
              className="group block glass-card p-8 h-full border border-indigo-electric/20 hover:border-indigo-electric/50 transition-all duration-500 hover:shadow-[0_0_40px_rgba(99,102,241,0.15)] relative overflow-hidden"
            >
              {/* BG gradient */}
              <div className="absolute inset-0 bg-gradient-to-br from-indigo-electric/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />

              <div className="relative z-10">
                <div className="w-14 h-14 rounded-2xl bg-gradient-to-br from-indigo-electric to-purple-600 flex items-center justify-center mb-6 shadow-[0_0_20px_rgba(99,102,241,0.4)] group-hover:shadow-[0_0_32px_rgba(99,102,241,0.6)] transition-all duration-300">
                  <Code2 size={24} className="text-white" />
                </div>

                <div className="section-label mb-2">Full Stack & ML</div>
                <h3 className="font-display font-bold text-2xl text-white mb-3">
                  Enterprise Engineering Portfolio
                </h3>
                <p className="text-white/50 leading-relaxed mb-6">
                  Deep technical capability across the entire stack: React frontends, Node.js APIs, Python ML pipelines, database architecture, and cloud deployment. Built for scale.
                </p>

                <div className="grid grid-cols-2 gap-2 mb-6">
                  {['React & React Native', 'Node.js / Express', 'ML Pipelines', 'MongoDB & MySQL'].map(item => (
                    <div key={item} className="flex items-center gap-2 text-white/60 text-sm">
                      <span className="w-1.5 h-1.5 rounded-full bg-indigo-electric flex-shrink-0" />
                      {item}
                    </div>
                  ))}
                </div>

                <div className="flex items-center gap-2 text-indigo-electric font-display font-semibold text-sm group-hover:gap-3 transition-all duration-200">
                  Explore capabilities
                  <ChevronRight size={16} />
                </div>
              </div>
            </Link>
          </motion.div>

          {/* Card 2 - Bot Studio */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <Link
              to="/bot-studio"
              className="group block glass-card p-8 h-full border border-lime-glow/20 hover:border-lime-glow/50 transition-all duration-500 hover:shadow-[0_0_40px_rgba(34,197,94,0.15)] relative overflow-hidden"
            >
              <div className="absolute inset-0 bg-gradient-to-br from-lime-glow/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />

              <div className="relative z-10">
                <div className="w-14 h-14 rounded-2xl bg-gradient-to-br from-lime-glow to-teal-cyber flex items-center justify-center mb-6 shadow-[0_0_20px_rgba(34,197,94,0.4)] group-hover:shadow-[0_0_32px_rgba(34,197,94,0.6)] transition-all duration-300">
                  <Zap size={24} className="text-space font-bold" />
                </div>

                <div className="section-label mb-2 text-lime-glow/80">Telegram Automation</div>
                <h3 className="font-display font-bold text-2xl text-white mb-3">
                  Event Bot Studio
                </h3>
                <p className="text-white/50 leading-relaxed mb-2">
                  <span className="text-teal-cyber font-semibold">"Say goodbye to paper invitations."</span> — Traditional paper call-cards are becoming obsolete. Custom Telegram bots modernize weddings, graduations & corporate events.
                </p>
                <p className="text-white/50 leading-relaxed mb-6">
                  Digital RSVPs, live attendance tracking, schedule delivery, venue coordinates — all inside Telegram.
                </p>

                <div className="grid grid-cols-2 gap-2 mb-6">
                  {['Wedding Bots', 'Graduation Bots', 'Corporate Events', 'Live RSVP Counter'].map(item => (
                    <div key={item} className="flex items-center gap-2 text-white/60 text-sm">
                      <span className="w-1.5 h-1.5 rounded-full bg-lime-glow flex-shrink-0" />
                      {item}
                    </div>
                  ))}
                </div>

                <div className="flex items-center gap-2 text-lime-glow font-display font-semibold text-sm group-hover:gap-3 transition-all duration-200">
                  See live demo
                  <ChevronRight size={16} />
                </div>
              </div>
            </Link>
          </motion.div>
        </div>
      </section>

      {/* ML TEASER */}
      <section className="px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto py-12">
        <Link to="/analytics" className="group block">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="glass-card p-8 border border-teal-cyber/20 hover:border-teal-cyber/40 transition-all duration-500 hover:shadow-[0_0_40px_rgba(20,184,166,0.12)] relative overflow-hidden"
          >
            {/* Animated bg graph simulation */}
            <div className="absolute right-0 bottom-0 w-1/2 h-full opacity-20 pointer-events-none">
              <svg viewBox="0 0 300 120" className="w-full h-full" preserveAspectRatio="none">
                <polyline
                  points="0,80 40,60 80,70 120,40 160,55 200,30 240,45 300,20"
                  fill="none"
                  stroke="#14b8a6"
                  strokeWidth="2"
                />
              </svg>
            </div>

            <div className="relative z-10 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-6">
              <div>
                <div className="flex items-center gap-2 mb-3">
                  <div className="w-10 h-10 rounded-xl bg-teal-cyber/20 border border-teal-cyber/30 flex items-center justify-center">
                    <BarChart3 size={18} className="text-teal-cyber" />
                  </div>
                  <div className="section-label text-teal-cyber/80">Deep Tech Showcase</div>
                </div>
                <h3 className="font-display font-bold text-2xl text-white mb-2">
                  Predictive ML Engine
                </h3>
                <p className="text-white/50 max-w-lg">
                  End-to-end machine learning pipeline: Elo rating systems, goal probability modeling, real-time match prediction with interactive dashboards. Built to impress tech recruiters.
                </p>
              </div>
              <div className="flex items-center gap-2 text-teal-cyber font-display font-semibold text-sm whitespace-nowrap group-hover:gap-4 transition-all duration-200 flex-shrink-0">
                Explore ML Dashboard
                <ChevronRight size={16} />
              </div>
            </div>
          </motion.div>
        </Link>
      </section>

      {/* TRUST BADGES */}
      <section className="px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto py-12">
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
          {TRUST_BADGES.map(({ icon: Icon, label, sub }, i) => (
            <motion.div
              key={label}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1, duration: 0.5 }}
              className="glass-card p-5 text-center hover:bg-white/[0.06] transition-all duration-300"
            >
              <div className="w-10 h-10 rounded-xl bg-indigo-electric/15 border border-indigo-electric/25 flex items-center justify-center mx-auto mb-3">
                <Icon size={18} className="text-indigo-electric" />
              </div>
              <p className="font-display font-bold text-white text-sm">{label}</p>
              <p className="text-white/40 text-xs mt-0.5">{sub}</p>
            </motion.div>
          ))}
        </div>
      </section>

      {/* CTA BANNER */}
      <section className="px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto py-16">
        <motion.div
          initial={{ opacity: 0, scale: 0.98 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="relative rounded-3xl overflow-hidden"
        >
          <div className="absolute inset-0 bg-gradient-to-r from-indigo-electric via-purple-700 to-teal-cyber opacity-90" />
          <div className="absolute inset-0 opacity-10"
            style={{
              backgroundImage: 'radial-gradient(circle at 20% 50%, white 1px, transparent 1px)',
              backgroundSize: '30px 30px',
            }}
          />
          <div className="relative z-10 p-10 sm:p-14 text-center">
            <p className="section-label text-white/70 mb-3">Let's Build Together</p>
            <h2 className="font-display font-bold text-3xl sm:text-4xl text-white mb-4">
              Ready to Modernize Your Event<br className="hidden sm:block" /> or Ship Your Next Product?
            </h2>
            <p className="text-white/70 mb-8 max-w-xl mx-auto">
              Whether it's a custom Telegram bot, a full-stack web app, or a machine learning pipeline — let's talk.
            </p>
            <div className="flex flex-wrap gap-4 justify-center">
              <Link
                to="/contact"
                className="px-8 py-3.5 rounded-xl bg-white text-indigo-electric font-display font-bold text-sm hover:bg-white/90 transition-all duration-200 hover:shadow-[0_0_30px_rgba(255,255,255,0.3)]"
              >
                Start a Project
              </Link>
              <a
                href="https://t.me/jonas_wjohn"
                className="px-8 py-3.5 rounded-xl bg-white/15 border border-white/30 text-white font-display font-bold text-sm hover:bg-white/25 transition-all duration-200"
              >
                Message on Telegram
              </a>
            </div>
          </div>
        </motion.div>
      </section>
    </motion.div>
  )
}
