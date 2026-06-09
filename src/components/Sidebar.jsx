import { Link, useLocation } from 'react-router-dom'
import { motion } from 'framer-motion'
import { Home, Zap, BarChart3, Code2, Mail, Phone, Send } from 'lucide-react'

const links = [
  { path: '/', icon: Home, label: 'Home' },
  { path: '/bot-studio', icon: Zap, label: 'Bot Studio' },
  { path: '/analytics', icon: BarChart3, label: 'ML Engine' },
  { path: '/services', icon: Code2, label: 'Services' },
  { path: '/contact', icon: Mail, label: 'Contact' },
]

export default function Sidebar() {
  const location = useLocation()

  return (
    <motion.aside
      initial={{ x: -80, opacity: 0 }}
      animate={{ x: 0, opacity: 1 }}
      transition={{ duration: 0.5, delay: 0.2 }}
      className="hidden xl:flex flex-col fixed left-6 top-1/2 -translate-y-1/2 z-30 gap-2"
    >
      <div className="glass-card p-2 flex flex-col gap-1">
        {links.map(({ path, icon: Icon, label }) => {
          const isActive = location.pathname === path
          return (
            <Link
              key={path}
              to={path}
              title={label}
              className={`relative group flex items-center justify-center w-10 h-10 rounded-lg transition-all duration-200 ${
                isActive
                  ? 'bg-indigo-electric/20 text-indigo-electric'
                  : 'text-white/30 hover:text-white/80 hover:bg-white/5'
              }`}
            >
              <Icon size={16} />
              {isActive && (
                <motion.div
                  layoutId="sidebar-pill"
                  className="absolute left-0 w-0.5 h-5 bg-indigo-electric rounded-r-full"
                  transition={{ type: 'spring', stiffness: 400, damping: 35 }}
                />
              )}
              {/* Tooltip */}
              <span className="absolute left-14 bg-space-light border border-white/10 text-white text-xs font-display font-medium px-2.5 py-1 rounded-lg opacity-0 group-hover:opacity-100 transition-opacity duration-200 pointer-events-none whitespace-nowrap">
                {label}
              </span>
            </Link>
          )
        })}
      </div>

      {/* Contact quick links */}
      <div className="glass-card p-2 flex flex-col gap-1 mt-2">
        <a
          href="tel:+251996246990"
          title="Call"
          className="flex items-center justify-center w-10 h-10 rounded-lg text-white/30 hover:text-teal-cyber hover:bg-teal-cyber/10 transition-all duration-200"
        >
          <Phone size={15} />
        </a>
        <a
          href="https://t.me/jonas_wjohn"
          title="Telegram"
          className="flex items-center justify-center w-10 h-10 rounded-lg text-white/30 hover:text-indigo-electric hover:bg-indigo-electric/10 transition-all duration-200"
        >
          <Send size={15} />
        </a>
      </div>
    </motion.aside>
  )
}
