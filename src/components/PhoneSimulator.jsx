import { useState, useEffect, useRef } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import confetti from 'canvas-confetti'
import { MapPin, Calendar, Clock, Users, CheckCircle2, Heart, GraduationCap, Briefcase } from 'lucide-react'

const BOT_CONFIGS = {
  wedding: {
    label: 'Wedding Bot',
    icon: Heart,
    color: '#f472b6',
    headerGrad: 'from-pink-600 to-rose-500',
    botName: 'Selamawit & Yonas Wedding',
    botAvatar: '💒',
    messages: [
      { type: 'received', text: '💒 Welcome to the Selamawit & Yonas Wedding RSVP Bot!\n\nYour digital invitation awaits. We are honored to have you join us on our special day.', delay: 0 },
      { type: 'received', text: '📅 Date: Saturday, August 16, 2025\n📍 Venue: Sheraton Addis, Grand Ballroom\n🕖 Ceremony: 6:00 PM EAT', delay: 600 },
      { type: 'received', text: 'Will you be joining us to celebrate?', delay: 1200 },
    ],
    actions: ['✅ Accept with Joy', '🙏 Regretfully Decline', 'ℹ️ More Details'],
    acceptedMsg: '🎉 We are THRILLED you\'re coming! Your seat is confirmed. We cannot wait to celebrate with you! ❤️',
    counter: true,
  },
  graduation: {
    label: 'Graduation Bot',
    icon: GraduationCap,
    color: '#818cf8',
    headerGrad: 'from-indigo-600 to-violet-600',
    botName: 'AAU Class of 2025',
    botAvatar: '🎓',
    messages: [
      { type: 'received', text: '🎓 Welcome to the AAU Graduation 2025 Information Bot!\n\nCongratulations to all graduates of the Class of 2025!', delay: 0 },
      { type: 'received', text: '📅 Ceremony Date: July 20, 2025\n⏰ Registration: 8:00 AM\n🏟️ Venue: AAU Main Campus Stadium\n📍 Coordinates: 9.0272° N, 38.7469° E', delay: 700 },
      { type: 'received', text: '📋 Select an option below to get more details:', delay: 1300 },
    ],
    actions: ['📋 Program Schedule', '🗺️ Venue & Parking', '👗 Dress Code', '📸 Photo Info'],
    acceptedMsg: '📋 PROGRAM SCHEDULE\n\n8:00 AM — Graduate Registration\n9:30 AM — Academic Procession\n10:00 AM — Opening Ceremony\n11:00 AM — Conferment of Degrees\n1:00 PM — Reception & Photos',
    counter: false,
  },
  corporate: {
    label: 'Corporate Bot',
    icon: Briefcase,
    color: '#14b8a6',
    headerGrad: 'from-teal-600 to-cyan-600',
    botName: 'TechEthio Summit 2025',
    botAvatar: '🏢',
    messages: [
      { type: 'received', text: '🏢 Welcome to TechEthio Summit 2025!\n\nThe premier technology conference in East Africa. Register now to secure your spot.', delay: 0 },
      { type: 'received', text: '📅 Sept 5–7, 2025\n📍 Hilton Addis Ababa\n👥 500+ Attendees Expected\n🎤 30+ Speakers', delay: 600 },
      { type: 'received', text: 'Choose your registration tier:', delay: 1200 },
    ],
    actions: ['🎟️ Early Bird — ETB 1,200', '💼 VIP Pass — ETB 3,500', '🌐 Virtual Access — Free', '📧 Speaker Info'],
    acceptedMsg: '✅ EARLY BIRD REGISTRATION\n\nTicket reserved! You will receive a confirmation and QR code within 24 hours.\n\n📲 Keep this bot open for event updates.',
    counter: false,
  },
}

export default function PhoneSimulator() {
  const [activeBot, setActiveBot] = useState('wedding')
  const [messages, setMessages] = useState([])
  const [rsvpCount, setRsvpCount] = useState(127)
  const [accepted, setAccepted] = useState(false)
  const [isTyping, setIsTyping] = useState(false)
  const chatContainerRef = useRef(null)
  const config = BOT_CONFIGS[activeBot]

  useEffect(() => {
    setMessages([])
    setAccepted(false)
    setIsTyping(false)

    const timers = []
    config.messages.forEach((msg, i) => {
      timers.push(setTimeout(() => {
        if (i === 0) setIsTyping(true)
        setTimeout(() => {
          setIsTyping(false)
          setMessages(prev => [...prev, msg])
          if (i < config.messages.length - 1) setIsTyping(true)
        }, 500)
      }, msg.delay))
    })

    return () => timers.forEach(clearTimeout)
  }, [activeBot])

  useEffect(() => {
    if (chatContainerRef.current) {
      chatContainerRef.current.scrollTo({
        top: chatContainerRef.current.scrollHeight,
        behavior: 'smooth'
      })
    }
  }, [messages, isTyping])

  const handleAction = (action, idx) => {
    const isAccept = idx === 0
    setMessages(prev => [
      ...prev,
      { type: 'sent', text: action },
    ])

    setTimeout(() => {
      setIsTyping(true)
      setTimeout(() => {
        setIsTyping(false)
        setMessages(prev => [...prev, { type: 'received', text: config.acceptedMsg }])
        if (isAccept && config.counter) {
          setRsvpCount(c => c + 1)
          setAccepted(true)
          fireConfetti()
        }
      }, 800)
    }, 300)
  }

  const fireConfetti = () => {
    confetti({
      particleCount: 120,
      spread: 80,
      origin: { y: 0.6 },
      colors: ['#f472b6', '#818cf8', '#34d399', '#fbbf24', '#60a5fa'],
    })
    setTimeout(() => {
      confetti({
        particleCount: 60,
        spread: 50,
        angle: 60,
        origin: { x: 0, y: 0.5 },
      })
      confetti({
        particleCount: 60,
        spread: 50,
        angle: 120,
        origin: { x: 1, y: 0.5 },
      })
    }, 250)
  }

  const BotIcon = config.icon

  return (
    <div className="flex flex-col items-center gap-8">
      {/* Bot selector tabs */}
      <div className="flex items-center gap-2 p-1.5 rounded-2xl bg-white/[0.04] border border-white/[0.08]">
        {Object.entries(BOT_CONFIGS).map(([key, cfg]) => {
          const Icon = cfg.icon
          return (
            <button
              key={key}
              onClick={() => setActiveBot(key)}
              className={`relative flex items-center gap-2 px-4 py-2.5 rounded-xl text-sm font-display font-semibold transition-all duration-300 ${
                activeBot === key
                  ? 'text-white'
                  : 'text-white/40 hover:text-white/70'
              }`}
            >
              {activeBot === key && (
                <motion.div
                  layoutId="bot-pill"
                  className="absolute inset-0 rounded-xl border"
                  style={{
                    background: `${cfg.color}20`,
                    borderColor: `${cfg.color}40`,
                  }}
                  transition={{ type: 'spring', stiffness: 400, damping: 35 }}
                />
              )}
              <Icon size={14} style={{ color: activeBot === key ? cfg.color : undefined }} className="relative z-10" />
              <span className="relative z-10 hidden sm:inline">{cfg.label}</span>
            </button>
          )
        })}
      </div>

      {/* Phone frame */}
      <motion.div
        key={activeBot}
        initial={{ opacity: 0, scale: 0.95, y: 20 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        transition={{ duration: 0.4, ease: 'easeOut' }}
        className="relative"
      >
        {/* Glow behind phone */}
        <div
          className="absolute -inset-8 rounded-[60px] blur-3xl opacity-25 pointer-events-none"
          style={{ background: config.color }}
        />

        {/* Phone outer shell */}
        <div className="relative w-72 bg-[#1a1a2e] rounded-[44px] p-3 shadow-[0_0_0_1px_rgba(255,255,255,0.12),0_32px_80px_rgba(0,0,0,0.8)]">
          {/* Screen notch */}
          <div className="absolute top-0 left-1/2 -translate-x-1/2 w-28 h-7 bg-[#1a1a2e] rounded-b-2xl z-20 flex items-center justify-center gap-2">
            <div className="w-1.5 h-1.5 rounded-full bg-black/80" />
            <div className="w-6 h-1.5 rounded-full bg-black/60" />
          </div>

          {/* Screen content */}
          <div className="rounded-[36px] overflow-hidden bg-[#0d1117] h-[560px] flex flex-col">
            {/* Telegram-style header */}
            <div className={`bg-gradient-to-r ${config.headerGrad} px-4 pt-10 pb-3 flex items-center gap-3 flex-shrink-0`}>
              <div className="w-9 h-9 rounded-full bg-white/20 flex items-center justify-center text-lg flex-shrink-0">
                {config.botAvatar}
              </div>
              <div className="min-w-0">
                <p className="text-white text-sm font-semibold leading-tight truncate">{config.botName}</p>
                <p className="text-white/60 text-xs">bot · online</p>
              </div>
            </div>

            {/* RSVP counter (wedding only) */}
            {config.counter && (
              <motion.div
                animate={accepted ? { scale: [1, 1.05, 1], backgroundColor: ['rgba(34,197,94,0.1)', 'rgba(34,197,94,0.2)', 'rgba(34,197,94,0.1)'] } : {}}
                transition={{ duration: 0.5 }}
                className="bg-lime-glow/10 border-b border-lime-glow/20 px-4 py-2 flex items-center gap-2 flex-shrink-0"
              >
                <Users size={12} className="text-lime-glow" />
                <span className="text-lime-glow text-xs font-mono font-semibold">
                  {rsvpCount} confirmed guests
                </span>
                {accepted && (
                  <motion.span
                    initial={{ opacity: 0, x: 10 }}
                    animate={{ opacity: 1, x: 0 }}
                    className="ml-auto text-lime-glow"
                  >
                    <CheckCircle2 size={12} />
                  </motion.span>
                )}
              </motion.div>
            )}

            {/* Chat messages */}
            <div ref={chatContainerRef} className="flex-1 overflow-y-auto p-3 flex flex-col gap-2.5 scrollbar-hide" style={{ scrollbarWidth: 'none' }}>
              <AnimatePresence initial={false}>
                {messages.map((msg, i) => (
                  <motion.div
                    key={i}
                    initial={{ opacity: 0, y: 10, scale: 0.95 }}
                    animate={{ opacity: 1, y: 0, scale: 1 }}
                    transition={{ duration: 0.25 }}
                    className={`${msg.type === 'sent' ? 'tg-bubble-sent' : 'tg-bubble-received'} whitespace-pre-line leading-relaxed`}
                  >
                    {msg.text}
                  </motion.div>
                ))}

                {isTyping && (
                  <motion.div
                    key="typing"
                    initial={{ opacity: 0, y: 6 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0 }}
                    className="tg-bubble-received flex items-center gap-1.5 !py-3 !px-4"
                  >
                    {[0, 1, 2].map(i => (
                      <motion.span
                        key={i}
                        animate={{ y: [0, -4, 0] }}
                        transition={{ duration: 0.6, delay: i * 0.12, repeat: Infinity }}
                        className="w-1.5 h-1.5 rounded-full bg-white/60 block"
                      />
                    ))}
                  </motion.div>
                )}
              </AnimatePresence>
            </div>

            {/* Action buttons */}
            <div className="p-3 flex flex-col gap-1.5 border-t border-white/[0.06] flex-shrink-0 bg-[#0d1117]">
              {config.actions.map((action, i) => (
                <button
                  key={action}
                  onClick={() => handleAction(action, i)}
                  className={i === 0 ? 'tg-btn-lime' : 'tg-btn'}
                >
                  {action}
                </button>
              ))}
            </div>
          </div>
        </div>
      </motion.div>
    </div>
  )
}
