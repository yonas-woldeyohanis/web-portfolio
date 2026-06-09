import { useState, useEffect } from 'react'
import { Link, useLocation } from 'react-router-dom'
import { motion, AnimatePresence } from 'framer-motion'
import { Menu, X, Code2, Zap, BarChart3, Layers, Mail } from 'lucide-react'

const navLinks = [
  { path: '/', label: 'Home', icon: Layers },
  { path: '/bot-studio', label: 'Bot Studio', icon: Zap },
  { path: '/analytics', label: 'ML Engine', icon: BarChart3 },
  { path: '/services', label: 'Services', icon: Code2 },
  { path: '/contact', label: 'Contact', icon: Mail },
]

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false)
  const [mobileOpen, setMobileOpen] = useState(false)
  const location = useLocation()

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20)
    window.addEventListener('scroll', onScroll)
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => {
    setMobileOpen(false)
  }, [location.pathname])

  return (
    <>
      <motion.nav
        initial={{ y: -80, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.6, ease: 'easeOut' }}
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
          scrolled
            ? 'bg-space/80 backdrop-blur-xl border-b border-white/[0.06] shadow-[0_4px_32px_rgba(0,0,0,0.4)]'
            : 'bg-transparent'
        }`}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16">
            {/* Logo */}
            <Link to="/" className="flex items-center gap-3 group">
              <div className="relative">
                <div className="w-9 h-9 rounded-xl bg-gradient-to-br from-indigo-electric to-teal-cyber flex items-center justify-center text-white font-display font-bold text-sm shadow-[0_0_16px_rgba(99,102,241,0.5)] group-hover:shadow-[0_0_24px_rgba(99,102,241,0.7)] transition-all duration-300">
                  YW
                </div>
                <span className="absolute -top-1 -right-1 w-2.5 h-2.5 bg-lime-glow rounded-full border-2 border-space animate-pulse" />
              </div>
              <div className="hidden sm:block">
                <span className="font-display font-bold text-white text-sm leading-none block">Yonas W.</span>
                <span className="font-mono text-[10px] text-indigo-electric/80 leading-none tracking-wider">FULL STACK · ML · BOTS</span>
              </div>
            </Link>

            {/* Desktop nav */}
            <div className="hidden md:flex items-center gap-1">
              {navLinks.map(({ path, label, icon: Icon }) => {
                const isActive = location.pathname === path
                return (
                  <Link
                    key={path}
                    to={path}
                    className={`relative flex items-center gap-2 px-4 py-2 rounded-lg text-sm font-display font-medium transition-all duration-200 ${
                      isActive
                        ? 'text-white'
                        : 'text-white/50 hover:text-white/90'
                    }`}
                  >
                    {isActive && (
                      <motion.div
                        layoutId="nav-pill"
                        className="absolute inset-0 bg-white/[0.08] rounded-lg border border-white/[0.12]"
                        transition={{ type: 'spring', stiffness: 400, damping: 35 }}
                      />
                    )}
                    <Icon size={14} className={isActive ? 'text-indigo-electric' : ''} />
                    <span className="relative z-10">{label}</span>
                  </Link>
                )
              })}
            </div>

            {/* CTA */}
            <div className="hidden md:flex items-center gap-3">
              <Link
                to="/contact"
                className="btn-primary text-xs px-5 py-2.5"
              >
                Hire Me
              </Link>
            </div>

            {/* Mobile hamburger */}
            <button
              onClick={() => setMobileOpen(!mobileOpen)}
              className="md:hidden p-2 rounded-lg text-white/60 hover:text-white hover:bg-white/10 transition-all"
            >
              {mobileOpen ? <X size={20} /> : <Menu size={20} />}
            </button>
          </div>
        </div>
      </motion.nav>

      {/* Mobile drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, x: '100%' }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: '100%' }}
            transition={{ type: 'spring', stiffness: 400, damping: 35 }}
            className="fixed inset-0 z-40 md:hidden"
          >
            <div className="absolute inset-0 bg-space/95 backdrop-blur-2xl pt-20 px-6">
              <div className="flex flex-col gap-2">
                {navLinks.map(({ path, label, icon: Icon }, i) => {
                  const isActive = location.pathname === path
                  return (
                    <motion.div
                      key={path}
                      initial={{ opacity: 0, x: 20 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: i * 0.06 }}
                    >
                      <Link
                        to={path}
                        className={`flex items-center gap-4 p-4 rounded-xl transition-all duration-200 ${
                          isActive
                            ? 'bg-indigo-electric/20 border border-indigo-electric/30 text-white'
                            : 'text-white/60 hover:bg-white/5 hover:text-white'
                        }`}
                      >
                        <Icon size={18} className={isActive ? 'text-indigo-electric' : ''} />
                        <span className="font-display font-semibold text-base">{label}</span>
                      </Link>
                    </motion.div>
                  )
                })}

                <motion.div
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  transition={{ delay: 0.35 }}
                  className="mt-6 pt-6 border-t border-white/10"
                >
                  <Link to="/contact" className="btn-primary w-full text-center block">
                    Hire Me
                  </Link>
                  <div className="mt-4 text-center">
                    <p className="text-white/40 text-xs font-mono">+251 996 246 990</p>
                    <p className="text-indigo-electric/80 text-xs font-mono mt-1">@jonas_wjohn</p>
                  </div>
                </motion.div>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  )
}
