import { motion } from 'framer-motion'
import { Code2, Database, Server, Smartphone, Globe, ArrowRight, CheckCircle2, Layers } from 'lucide-react'
import { Link } from 'react-router-dom'
import { ServicesBackground } from '../components/Backgrounds'

const pageTransition = {
  initial: { opacity: 0, y: 20 },
  animate: { opacity: 1, y: 0, transition: { duration: 0.5, ease: 'easeOut' } },
  exit: { opacity: 0, y: -10, transition: { duration: 0.3 } },
}

const SERVICES = [
  {
    icon: Globe,
    title: 'Web Application Development',
    tagline: 'React · Next.js · TypeScript',
    color: '#6366f1',
    features: [
      'Single Page Applications (SPA)',
      'Server-Side Rendering (SSR)',
      'Progressive Web Apps (PWA)',
      'Dashboard & Admin Portals',
      'E-commerce Platforms',
      'Real-time Applications',
    ],
  },
  {
    icon: Smartphone,
    title: 'Mobile App Development',
    tagline: 'React Native · Expo',
    color: '#14b8a6',
    features: [
      'Cross-platform iOS & Android',
      'Native device integrations',
      'Offline-first architecture',
      'Push notifications',
      'Payment integrations',
      'App Store deployment',
    ],
  },
  {
    icon: Server,
    title: 'Backend API Engineering',
    tagline: 'Node.js · Express · Python · FastAPI',
    color: '#22c55e',
    features: [
      'RESTful API design',
      'GraphQL endpoints',
      'Authentication (JWT, OAuth)',
      'Webhook integrations',
      'Rate limiting & security',
      'API documentation',
    ],
  },
  {
    icon: Database,
    title: 'Database Architecture',
    tagline: 'MongoDB · MySQL · PostgreSQL',
    color: '#f59e0b',
    features: [
      'Schema design & modeling',
      'Query optimization',
      'Data migration strategies',
      'Indexing & performance',
      'Backup & recovery',
      'Replication setup',
    ],
  },
  {
    icon: Code2,
    title: 'Telegram Bot Development',
    tagline: 'Bot API · Python-telegram-bot',
    color: '#38bdf8',
    features: [
      'Event invitation bots',
      'Business automation bots',
      'Payment collection bots',
      'Customer service bots',
      'Group management tools',
      'Webhook integration',
    ],
  },
  {
    icon: Layers,
    title: 'ML & Data Engineering',
    tagline: 'Python · XGBoost · TensorFlow',
    color: '#e879f9',
    features: [
      'Predictive modeling',
      'Data pipeline design',
      'Feature engineering',
      'Model evaluation & tuning',
      'Real-time scoring API',
      'Dashboard visualization',
    ],
  },
]

const WORKFLOW = [
  {
    phase: 'Architecture',
    icon: '🗺️',
    desc: 'System design, technology selection, data flow diagrams, and project scoping.',
    deliverable: 'Architecture document + ERD',
  },
  {
    phase: 'Database Design',
    icon: '🗄️',
    desc: 'Schema modeling, relationship design, normalization, and index planning.',
    deliverable: 'DB schema + migration scripts',
  },
  {
    phase: 'Backend APIs',
    icon: '⚙️',
    desc: 'RESTful or GraphQL endpoints, authentication, business logic, and third-party integrations.',
    deliverable: 'Documented API + test suite',
  },
  {
    phase: 'Frontend Build',
    icon: '🖥️',
    desc: 'Responsive UI, state management, API integration, and performance optimization.',
    deliverable: 'Production-ready UI',
  },
  {
    phase: 'Client Deployment',
    icon: '🚀',
    desc: 'CI/CD pipeline, environment setup, monitoring, and post-launch support.',
    deliverable: 'Live product + handoff docs',
  },
]

const PRICING = [
  {
    name: 'Telegram Bot',
    price: 'ETB 3,500+',
    desc: 'Custom event bots for weddings, graduations, or corporate events',
    features: ['Custom bot design', 'RSVP tracking', 'Schedule delivery', 'Venue coordinates', '30-day support'],
    cta: 'Order Bot',
    highlight: true,
  },
  {
    name: 'Web App',
    price: 'ETB 15,000+',
    desc: 'Full-stack web application from design to deployment',
    features: ['React frontend', 'Node.js API', 'Database setup', 'Auth system', 'Deployment & hosting'],
    cta: 'Discuss Project',
    highlight: false,
  },
  {
    name: 'ML System',
    price: 'Custom Quote',
    desc: 'End-to-end machine learning pipeline and prediction API',
    features: ['Data engineering', 'Model training', 'Prediction API', 'Dashboard', 'Ongoing model tuning'],
    cta: 'Get Quote',
    highlight: false,
  },
]

export default function FullStackServices() {
  return (
    <motion.div {...pageTransition} className="min-h-screen">
      <ServicesBackground />
      {/* HERO */}
      <section className="relative pt-32 pb-16 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
        <div className="text-center mb-16">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-indigo-electric/10 border border-indigo-electric/25 mb-8"
          >
            <Code2 size={12} className="text-indigo-electric" />
            <span className="text-xs font-mono text-indigo-electric/90 tracking-wider">FULL-STACK CAPABILITIES & SERVICES</span>
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="font-display font-bold text-4xl sm:text-5xl lg:text-6xl text-white mb-6 leading-tight"
          >
            From Concept to{' '}
            <span className="text-gradient-indigo">Production</span>
          </motion.h1>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="text-white/55 text-lg leading-relaxed max-w-2xl mx-auto"
          >
            Full ownership of the engineering lifecycle. Architecture decisions, database design, backend APIs, frontend delivery, and cloud deployment — handled with precision.
          </motion.p>
        </div>
      </section>

      {/* SERVICE GRID */}
      <section className="px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto pb-16">
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          className="section-label text-center mb-4"
        >
          Capability Matrix
        </motion.div>
        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="font-display font-bold text-3xl text-center text-white mb-10"
        >
          What I Build
        </motion.h2>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {SERVICES.map(({ icon: Icon, title, tagline, color, features }, i) => (
            <motion.div
              key={title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.07 }}
              className="glass-card-hover p-6 group"
            >
              <div
                className="w-12 h-12 rounded-2xl flex items-center justify-center mb-5 transition-all duration-300 group-hover:scale-110"
                style={{ background: `${color}15`, border: `1px solid ${color}30` }}
              >
                <Icon size={22} style={{ color }} />
              </div>

              <h3 className="font-display font-bold text-white text-base mb-1">{title}</h3>
              <p className="font-mono text-xs mb-4" style={{ color: `${color}80` }}>{tagline}</p>

              <ul className="space-y-2">
                {features.map(f => (
                  <li key={f} className="flex items-center gap-2 text-white/50 text-sm">
                    <CheckCircle2 size={13} style={{ color: `${color}80` }} className="flex-shrink-0" />
                    {f}
                  </li>
                ))}
              </ul>
            </motion.div>
          ))}
        </div>
      </section>

      {/* WORKFLOW TIMELINE */}
      <section className="px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto pb-16">
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          className="section-label text-center mb-4"
        >
          Project Lifecycle
        </motion.div>
        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="font-display font-bold text-3xl text-center text-white mb-10"
        >
          Architecture → Deployment
        </motion.h2>

        <div className="relative">
          {/* Connecting line */}
          <div className="absolute left-0 right-0 top-6 h-px bg-gradient-to-r from-transparent via-indigo-electric/30 to-transparent hidden lg:block" />

          <div className="grid grid-cols-1 sm:grid-cols-3 lg:grid-cols-5 gap-5">
            {WORKFLOW.map(({ phase, icon, desc, deliverable }, i) => (
              <motion.div
                key={phase}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className="glass-card p-5 relative text-center"
              >
                <div className="w-12 h-12 rounded-2xl bg-indigo-electric/15 border border-indigo-electric/25 flex items-center justify-center text-xl mx-auto mb-3 relative z-10">
                  {icon}
                </div>
                <p className="font-mono text-[10px] text-indigo-electric/60 tracking-widest mb-1">PHASE {i + 1}</p>
                <h3 className="font-display font-bold text-white text-sm mb-2">{phase}</h3>
                <p className="text-white/40 text-xs leading-relaxed mb-3">{desc}</p>
                <div className="bg-indigo-electric/10 border border-indigo-electric/20 rounded-lg px-2 py-1.5">
                  <p className="text-indigo-electric/70 text-[10px] font-mono leading-tight">{deliverable}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* PRICING */}
      <section className="px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto pb-16">
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          className="section-label text-center mb-4"
        >
          Pricing
        </motion.div>
        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="font-display font-bold text-3xl text-center text-white mb-10"
        >
          Transparent Starting Rates
        </motion.h2>

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
          {PRICING.map(({ name, price, desc, features, cta, highlight }, i) => (
            <motion.div
              key={name}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              className={`glass-card p-7 flex flex-col ${highlight ? 'border-lime-glow/40 shadow-[0_0_30px_rgba(34,197,94,0.12)]' : 'border-white/[0.08]'}`}
            >
              {highlight && (
                <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-lime-glow/15 border border-lime-glow/30 text-lime-glow text-[10px] font-mono font-semibold mb-4 self-start">
                  ⭐ MOST POPULAR
                </div>
              )}

              <h3 className="font-display font-bold text-white text-lg mb-1">{name}</h3>
              <p className="text-white/45 text-sm mb-3">{desc}</p>
              <p className={`font-display font-bold text-2xl mb-5 ${highlight ? 'text-lime-glow' : 'text-white'}`}>{price}</p>

              <ul className="space-y-2.5 mb-6 flex-1">
                {features.map(f => (
                  <li key={f} className="flex items-center gap-2 text-white/55 text-sm">
                    <CheckCircle2 size={13} className={highlight ? 'text-lime-glow' : 'text-indigo-electric/70'} />
                    {f}
                  </li>
                ))}
              </ul>

              <Link to="/contact" className={highlight ? 'btn-lime text-center' : 'btn-secondary text-center'}>
                {cta}
              </Link>
            </motion.div>
          ))}
        </div>
      </section>
    </motion.div>
  )
}
