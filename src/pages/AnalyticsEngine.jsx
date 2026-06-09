import { useState, useEffect } from 'react'
import { motion } from 'framer-motion'
import { BarChart3, Cpu, TrendingUp, Target, Shuffle, RefreshCw } from 'lucide-react'
import { Link } from 'react-router-dom'
import MLChart, { CircularGauge } from '../components/MLChart'
import { AnalyticsBackground } from '../components/Backgrounds'

const pageTransition = {
  initial: { opacity: 0, y: 20 },
  animate: { opacity: 1, y: 0, transition: { duration: 0.5, ease: 'easeOut' } },
  exit: { opacity: 0, y: -10, transition: { duration: 0.3 } },
}

const MOCK_MATCHES = [
  {
    id: 1,
    home: { name: 'Man City', logo: '🔵', rating: 1720 },
    away: { name: 'Arsenal', logo: '🔴', rating: 1680 },
    league: 'Premier League',
    date: 'Jun 14 · 19:45',
    defaultSlider: 65,
  },
  {
    id: 2,
    home: { name: 'Liverpool', logo: '🟠', rating: 1700 },
    away: { name: 'Chelsea', logo: '🔵', rating: 1620 },
    league: 'Premier League',
    date: 'Jun 15 · 16:00',
    defaultSlider: 72,
  },
  {
    id: 3,
    home: { name: 'Arsenal', logo: '🔴', rating: 1680 },
    away: { name: 'Liverpool', logo: '🟠', rating: 1700 },
    league: 'Champions League',
    date: 'Jun 18 · 20:00',
    defaultSlider: 48,
  },
]

function MatchCard({ match }) {
  const [slider, setSlider] = useState(match.defaultSlider)

  const winProb = slider
  const drawProb = Math.max(5, Math.round((100 - slider) * 0.28))
  const lossProb = Math.max(5, 100 - winProb - drawProb)
  const overUnder = slider > 60 ? Math.min(98, 55 + slider * 0.4) : Math.max(25, slider * 0.6)
  const btts = Math.round(35 + slider * 0.25)

  return (
    <div className="glass-card-hover p-5 space-y-4">
      {/* Match header */}
      <div className="flex items-center justify-between">
        <span className="text-xs font-mono text-white/30">{match.league}</span>
        <span className="text-xs font-mono text-white/30">{match.date}</span>
      </div>

      <div className="flex items-center justify-between gap-4">
        <div className="text-center flex-1">
          <div className="text-2xl mb-1">{match.home.logo}</div>
          <p className="font-display font-semibold text-white text-sm">{match.home.name}</p>
          <p className="font-mono text-white/35 text-xs">Elo {match.home.rating}</p>
        </div>

        <div className="flex flex-col items-center gap-1">
          <span className="font-mono font-bold text-white/50 text-xs">VS</span>
          <div className="w-px h-8 bg-white/10" />
        </div>

        <div className="text-center flex-1">
          <div className="text-2xl mb-1">{match.away.logo}</div>
          <p className="font-display font-semibold text-white text-sm">{match.away.name}</p>
          <p className="font-mono text-white/35 text-xs">Elo {match.away.rating}</p>
        </div>
      </div>

      {/* Slider */}
      <div>
        <div className="flex justify-between text-xs font-mono text-white/40 mb-2">
          <span>Away dominance</span>
          <span>Home dominance</span>
        </div>
        <input
          type="range"
          min={15}
          max={90}
          value={slider}
          onChange={e => setSlider(Number(e.target.value))}
          className="w-full accent-indigo-500"
          style={{ accentColor: '#6366f1' }}
        />
        <div className="flex justify-between text-xs font-mono text-white/40 mt-1">
          <span>{100 - winProb - drawProb}%</span>
          <span>Draw {drawProb}%</span>
          <span>{winProb}%</span>
        </div>
      </div>

      {/* Gauges */}
      <div className="flex items-center justify-around pt-1">
        <CircularGauge value={winProb} color="#6366f1" label="Home Win" size={80} />
        <CircularGauge value={Math.round(overUnder)} color="#14b8a6" label="Over 2.5" size={80} />
        <CircularGauge value={btts} color="#22c55e" label="BTTS" size={80} />
      </div>

      {/* Output row */}
      <div className="grid grid-cols-3 gap-2 pt-1 border-t border-white/[0.06]">
        {[
          { label: 'Home Win', val: `${winProb}%`, color: '#818cf8' },
          { label: 'O/U Line', val: slider > 55 ? 'Over' : 'Under', color: '#2dd4bf' },
          { label: 'BTTS', val: btts > 55 ? 'Yes' : 'No', color: '#4ade80' },
        ].map(({ label, val, color }) => (
          <div key={label} className="text-center">
            <p className="text-white/30 text-[10px] font-mono mb-0.5">{label}</p>
            <p className="font-mono font-bold text-sm" style={{ color }}>{val}</p>
          </div>
        ))}
      </div>
    </div>
  )
}

const PIPELINE_STAGES = [
  { icon: '📥', label: 'Data Ingestion', desc: 'Historical match data, player stats, weather, odds APIs', color: '#6366f1' },
  { icon: '🔧', label: 'Feature Engineering', desc: 'Elo ratings, recent form, H2H records, goal expectancy', color: '#818cf8' },
  { icon: '🤖', label: 'Model Training', desc: 'XGBoost + Ensemble: win/draw/loss classifier, goals regressor', color: '#14b8a6' },
  { icon: '📊', label: 'Prediction Output', desc: 'Probability distributions, O/U lines, BTTS, value bet flags', color: '#22c55e' },
]

export default function AnalyticsEngine() {
  return (
    <motion.div {...pageTransition} className="min-h-screen">
      <AnalyticsBackground />
      {/* HERO */}
      <section className="relative pt-32 pb-16 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
        <div className="text-center mb-12">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-teal-cyber/10 border border-teal-cyber/25 mb-8"
          >
            <Cpu size={12} className="text-teal-cyber" />
            <span className="text-xs font-mono text-teal-cyber/90 tracking-wider">PREDICTIVE ML ENGINE · YONI BET BOT</span>
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="font-display font-bold text-4xl sm:text-5xl lg:text-6xl text-white mb-6 leading-tight"
          >
            End-to-End{' '}
            <span className="text-gradient-indigo">Machine Learning</span>
            <br />
            Pipeline
          </motion.h1>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="text-white/55 text-lg leading-relaxed max-w-2xl mx-auto"
          >
            Deep dive into the Yoni Bet Bot's predictive system: data engineering, Elo rating computation, goal probability modeling, and real-time match predictions built for tech recruiters to evaluate.
          </motion.p>
        </div>
      </section>

      {/* ML PIPELINE DIAGRAM */}
      <section className="px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto pb-12">
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          className="section-label text-center mb-4"
        >
          Architecture
        </motion.div>
        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="font-display font-bold text-3xl text-center text-white mb-10"
        >
          ML Pipeline Stages
        </motion.h2>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {PIPELINE_STAGES.map(({ icon, label, desc, color }, i) => (
            <motion.div
              key={label}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              className="glass-card p-5 relative"
            >
              <div className="text-2xl mb-3">{icon}</div>
              <p className="font-mono text-[10px] tracking-widest mb-1" style={{ color: `${color}90` }}>
                STAGE {String(i + 1).padStart(2, '0')}
              </p>
              <h3 className="font-display font-bold text-white text-sm mb-2">{label}</h3>
              <p className="text-white/45 text-xs leading-relaxed">{desc}</p>
              {i < PIPELINE_STAGES.length - 1 && (
                <div className="absolute top-6 -right-2 hidden lg:block text-white/20 text-sm z-10">→</div>
              )}
            </motion.div>
          ))}
        </div>
      </section>

      {/* LIVE ELO CHART */}
      <section className="px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto pb-12">
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          className="section-label text-center mb-4"
        >
          Live Data Visualization
        </motion.div>
        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="font-display font-bold text-3xl text-center text-white mb-10"
        >
          Real-Time Elo Rating Dashboard
        </motion.h2>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="glass-card p-6 sm:p-8"
        >
          <div className="flex items-center gap-3 mb-6">
            <div className="w-9 h-9 rounded-xl bg-teal-cyber/15 border border-teal-cyber/25 flex items-center justify-center">
              <TrendingUp size={16} className="text-teal-cyber" />
            </div>
            <div>
              <p className="font-display font-semibold text-white text-sm">Team Elo Rating Tracker</p>
              <p className="text-white/35 text-xs font-mono">Updates every 2 seconds · Toggle teams with buttons</p>
            </div>
          </div>
          <MLChart />
        </motion.div>
      </section>

      {/* MATCH PREDICTOR */}
      <section className="px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto pb-12">
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          className="section-label text-center mb-4"
        >
          Interactive Demo
        </motion.div>
        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="font-display font-bold text-3xl text-center text-white mb-3"
        >
          Live Match Predictor
        </motion.h2>
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.1 }}
          className="text-white/45 text-center mb-10 max-w-xl mx-auto"
        >
          Adjust the prediction slider for each match and watch the model's probability outputs update in real time.
        </motion.p>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {MOCK_MATCHES.map((match, i) => (
            <motion.div
              key={match.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
            >
              <MatchCard match={match} />
            </motion.div>
          ))}
        </div>
      </section>

      {/* TECH STACK USED */}
      <section className="px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto pb-16">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="glass-card p-8 border border-indigo-electric/20"
        >
          <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-6">
            <div>
              <p className="section-label mb-2">Tech Stack</p>
              <h3 className="font-display font-bold text-xl text-white mb-2">Built with Production-Grade Tools</h3>
              <div className="flex flex-wrap gap-2 mt-3">
                {['Python', 'XGBoost', 'Pandas', 'NumPy', 'Scikit-learn', 'PostgreSQL', 'FastAPI', 'Telegram Bot API', 'Docker'].map(tech => (
                  <span key={tech} className="px-3 py-1 rounded-lg bg-indigo-electric/10 border border-indigo-electric/25 text-indigo-electric/80 text-xs font-mono">
                    {tech}
                  </span>
                ))}
              </div>
            </div>
            <Link to="/contact" className="btn-primary whitespace-nowrap flex-shrink-0">
              Discuss a Project
            </Link>
          </div>
        </motion.div>
      </section>
    </motion.div>
  )
}
