import { useState, useEffect, useRef } from 'react'
import { motion, AnimatePresence } from 'framer-motion'

// Generate fake time-series data for Elo ratings
function generateEloSeries(seed = 1500, points = 30) {
  const data = []
  let val = seed
  for (let i = 0; i < points; i++) {
    val += (Math.random() - 0.48) * 18
    data.push(Math.round(val))
  }
  return data
}

const TEAMS = {
  'Man City': { color: '#6bbfff', elo: generateEloSeries(1720, 30) },
  'Arsenal': { color: '#ef4444', elo: generateEloSeries(1680, 30) },
  'Liverpool': { color: '#f97316', elo: generateEloSeries(1700, 30) },
  'Chelsea': { color: '#3b82f6', elo: generateEloSeries(1620, 30) },
}

function SvgLineChart({ series, width = 560, height = 200 }) {
  const [progress, setProgress] = useState(0)
  const frameRef = useRef()

  useEffect(() => {
    setProgress(0)
    let start = null
    const duration = 1600

    const animate = (ts) => {
      if (!start) start = ts
      const elapsed = ts - start
      setProgress(Math.min(elapsed / duration, 1))
      if (elapsed < duration) frameRef.current = requestAnimationFrame(animate)
    }
    frameRef.current = requestAnimationFrame(animate)
    return () => cancelAnimationFrame(frameRef.current)
  }, [series])

  if (!series || series.length === 0) return null

  const allVals = Object.values(series).flat()
  const minV = Math.min(...allVals) - 20
  const maxV = Math.max(...allVals) + 20
  const range = maxV - minV
  const pts = Object.values(series)[0].length

  const toX = i => (i / (pts - 1)) * width
  const toY = v => height - ((v - minV) / range) * height

  const buildPath = (data) => {
    const visible = Math.ceil(data.length * progress)
    const slice = data.slice(0, visible)
    if (slice.length < 2) return ''
    const points = slice.map((v, i) => `${toX(i)},${toY(v)}`)
    return `M ${points.join(' L ')}`
  }

  return (
    <svg viewBox={`0 0 ${width} ${height}`} className="w-full" style={{ height }}>
      <defs>
        {Object.entries(series).map(([name, data], idx) => (
          <linearGradient key={name} id={`grad-${idx}`} x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor={Object.values(TEAMS)[idx]?.color ?? '#6366f1'} stopOpacity="0.3" />
            <stop offset="100%" stopColor={Object.values(TEAMS)[idx]?.color ?? '#6366f1'} stopOpacity="0" />
          </linearGradient>
        ))}
      </defs>

      {/* Grid lines */}
      {[0.2, 0.4, 0.6, 0.8].map(pct => (
        <line
          key={pct}
          x1={0} y1={height * pct}
          x2={width} y2={height * pct}
          stroke="rgba(255,255,255,0.06)"
          strokeWidth={1}
        />
      ))}

      {/* Lines */}
      {Object.entries(series).map(([name, data], idx) => {
        const color = Object.values(TEAMS)[idx]?.color ?? '#6366f1'
        const d = buildPath(data)
        return (
          <g key={name}>
            <path
              d={d}
              fill="none"
              stroke={color}
              strokeWidth={2}
              strokeLinecap="round"
              strokeLinejoin="round"
              opacity={0.9}
            />
            {/* Latest dot */}
            {(() => {
              const visible = Math.ceil(data.length * progress)
              if (visible < 1) return null
              const last = data[visible - 1]
              return (
                <circle
                  cx={toX(visible - 1)}
                  cy={toY(last)}
                  r={4}
                  fill={color}
                  stroke="rgba(0,0,0,0.5)"
                  strokeWidth={1.5}
                />
              )
            })()}
          </g>
        )
      })}
    </svg>
  )
}

// Circular gauge component
function CircularGauge({ value, max = 100, color, label, size = 100 }) {
  const r = 38
  const circ = 2 * Math.PI * r
  const pct = value / max
  const dash = pct * circ

  return (
    <div className="flex flex-col items-center gap-1">
      <div className="relative" style={{ width: size, height: size }}>
        <svg viewBox="0 0 100 100" width={size} height={size}>
          <circle cx="50" cy="50" r={r} fill="none" stroke="rgba(255,255,255,0.07)" strokeWidth="8" />
          <motion.circle
            cx="50" cy="50" r={r}
            fill="none"
            stroke={color}
            strokeWidth="8"
            strokeLinecap="round"
            strokeDasharray={`${dash} ${circ}`}
            strokeDashoffset={circ * 0.25}
            animate={{ strokeDasharray: `${dash} ${circ}` }}
            transition={{ duration: 0.4, ease: 'easeOut' }}
            style={{ filter: `drop-shadow(0 0 6px ${color}80)` }}
          />
        </svg>
        <div className="absolute inset-0 flex items-center justify-center flex-col">
          <span className="font-mono font-bold text-white text-sm leading-none">{value}%</span>
        </div>
      </div>
      <span className="text-white/50 text-xs font-mono text-center leading-tight">{label}</span>
    </div>
  )
}

export default function MLChart() {
  const [activeTeams, setActiveTeams] = useState(Object.keys(TEAMS).slice(0, 3))
  const [tick, setTick] = useState(0)
  const [eloData, setEloData] = useState(
    Object.fromEntries(Object.entries(TEAMS).map(([k, v]) => [k, v.elo]))
  )

  // Live update elo data every 2s
  useEffect(() => {
    const id = setInterval(() => {
      setEloData(prev => {
        const next = {}
        for (const [k, arr] of Object.entries(prev)) {
          const last = arr[arr.length - 1]
          const newVal = Math.max(1400, Math.min(1900, last + (Math.random() - 0.48) * 15))
          next[k] = [...arr.slice(1), Math.round(newVal)]
        }
        return next
      })
      setTick(t => t + 1)
    }, 2000)
    return () => clearInterval(id)
  }, [])

  const filteredSeries = Object.fromEntries(
    Object.entries(eloData).filter(([k]) => activeTeams.includes(k))
  )

  return (
    <div className="space-y-4">
      {/* Legend / team toggles */}
      <div className="flex flex-wrap gap-2">
        {Object.entries(TEAMS).map(([name, { color }]) => {
          const active = activeTeams.includes(name)
          return (
            <button
              key={name}
              onClick={() => setActiveTeams(prev =>
                active ? prev.filter(n => n !== name) : [...prev, name]
              )}
              className="flex items-center gap-2 px-3 py-1.5 rounded-lg text-xs font-mono font-medium transition-all duration-200"
              style={{
                background: active ? `${color}20` : 'rgba(255,255,255,0.04)',
                border: `1px solid ${active ? color + '60' : 'rgba(255,255,255,0.08)'}`,
                color: active ? color : 'rgba(255,255,255,0.4)',
              }}
            >
              <span className="w-2 h-2 rounded-full flex-shrink-0" style={{ background: active ? color : 'rgba(255,255,255,0.2)' }} />
              {name}
            </button>
          )
        })}
        <span className="ml-auto font-mono text-white/20 text-xs flex items-center gap-1">
          <span className="w-1.5 h-1.5 rounded-full bg-lime-glow animate-pulse" />
          LIVE
        </span>
      </div>

      {/* SVG chart */}
      <div className="rounded-xl overflow-hidden bg-white/[0.02] border border-white/[0.06] p-4">
        <p className="text-white/30 text-xs font-mono mb-3">ELO RATING TRENDS — LAST 30 MATCHES</p>
        <SvgLineChart series={filteredSeries} height={160} />
        {/* X-axis labels */}
        <div className="flex justify-between mt-2">
          {['Match -29', 'Match -20', 'Match -10', 'Now'].map(l => (
            <span key={l} className="text-white/20 text-[10px] font-mono">{l}</span>
          ))}
        </div>
      </div>

      {/* Current Elo values */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
        {Object.entries(eloData).map(([name, arr]) => {
          const cfg = TEAMS[name]
          const last = arr[arr.length - 1]
          const prev = arr[arr.length - 2]
          const delta = last - prev
          return (
            <div
              key={name}
              className="p-3 rounded-xl text-center"
              style={{
                background: `${cfg.color}0a`,
                border: `1px solid ${cfg.color}25`,
              }}
            >
              <p className="text-white/50 text-xs font-mono truncate">{name}</p>
              <p className="font-mono font-bold text-white text-lg leading-tight mt-0.5">{last}</p>
              <p className={`text-xs font-mono ${delta >= 0 ? 'text-lime-glow' : 'text-red-400'}`}>
                {delta >= 0 ? '+' : ''}{delta}
              </p>
            </div>
          )
        })}
      </div>
    </div>
  )
}

export { CircularGauge }
