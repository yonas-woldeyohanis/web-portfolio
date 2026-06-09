import { Link } from 'react-router-dom'
import { Send, Phone, Github, Linkedin, MessageCircle } from 'lucide-react'

export default function Footer() {
  return (
    <footer className="relative z-10 mt-24 border-t border-white/[0.06]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          {/* Brand */}
          <div className="md:col-span-2">
            <div className="flex items-center gap-3 mb-4">
              <div className="w-9 h-9 rounded-xl bg-gradient-to-br from-indigo-electric to-teal-cyber flex items-center justify-center text-white font-display font-bold text-sm">
                YW
              </div>
              <div>
                <span className="font-display font-bold text-white text-sm block">Yonas Weldeyohannes</span>
                <span className="font-mono text-[10px] text-indigo-electric/80 tracking-wider">ENGINEER · BUILDER · INNOVATOR</span>
              </div>
            </div>
            <p className="text-white/40 text-sm leading-relaxed max-w-xs">
              Building enterprise-grade software and intelligent automation systems that modernize how people connect, celebrate, and grow.
            </p>
            <div className="flex items-center gap-3 mt-5">
              <a href="https://t.me/jonas_wjohn" className="p-2 rounded-lg bg-white/5 border border-white/10 text-white/50 hover:text-indigo-electric hover:border-indigo-electric/30 transition-all duration-200">
                <Send size={15} />
              </a>
              <a href="tel:+251996246990" className="p-2 rounded-lg bg-white/5 border border-white/10 text-white/50 hover:text-teal-cyber hover:border-teal-cyber/30 transition-all duration-200">
                <Phone size={15} />
              </a>
              <a href="#" className="p-2 rounded-lg bg-white/5 border border-white/10 text-white/50 hover:text-lime-glow hover:border-lime-glow/30 transition-all duration-200">
                <Github size={15} />
              </a>
              <a href="#" className="p-2 rounded-lg bg-white/5 border border-white/10 text-white/50 hover:text-blue-400 hover:border-blue-400/30 transition-all duration-200">
                <Linkedin size={15} />
              </a>
            </div>
          </div>

          {/* Navigation */}
          <div>
            <h4 className="font-display font-semibold text-white/80 text-sm mb-4">Portfolio</h4>
            <ul className="space-y-2.5">
              {[
                { to: '/', label: 'Home' },
                { to: '/bot-studio', label: 'Bot Studio' },
                { to: '/analytics', label: 'ML Engine' },
                { to: '/services', label: 'Services' },
              ].map(({ to, label }) => (
                <li key={to}>
                  <Link to={to} className="text-white/40 hover:text-white/90 text-sm transition-colors duration-200">{label}</Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4 className="font-display font-semibold text-white/80 text-sm mb-4">Get in Touch</h4>
            <div className="space-y-3">
              <div className="flex items-center gap-2 text-white/40 text-sm">
                <Phone size={13} className="text-teal-cyber/80" />
                <span>+251 996 246 990</span>
              </div>
              <div className="flex items-center gap-2 text-white/40 text-sm">
                <MessageCircle size={13} className="text-indigo-electric/80" />
                <span>@jonas_wjohn</span>
              </div>
              <div className="mt-4">
                <Link to="/contact" className="btn-primary text-xs px-4 py-2.5 inline-flex">
                  Start a Project
                </Link>
              </div>
            </div>
          </div>
        </div>

        <div className="mt-10 pt-6 border-t border-white/[0.06] flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="text-white/25 text-xs font-mono">
            © 2025 Yonas Weldeyohannes. All rights reserved.
          </p>
          <div className="flex items-center gap-1">
            <span className="w-2 h-2 rounded-full bg-lime-glow animate-pulse" />
            <span className="text-white/25 text-xs font-mono">Available for work</span>
          </div>
        </div>
      </div>
    </footer>
  )
}
