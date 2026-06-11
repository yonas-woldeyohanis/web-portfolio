import { motion, useMotionValue, useSpring, useTransform } from 'framer-motion'
import { useEffect, useState } from 'react'

// Custom hook for high-performance cursor tracking
function useMousePosition() {
  const mouseX = useMotionValue(0)
  const mouseY = useMotionValue(0)

  useEffect(() => {
    const handleMouseMove = (e) => {
      // Normalize coordinates between -1 and 1
      const x = (e.clientX / window.innerWidth) * 2 - 1
      const y = (e.clientY / window.innerHeight) * 2 - 1
      mouseX.set(x)
      mouseY.set(y)
    }

    window.addEventListener('mousemove', handleMouseMove)
    return () => window.removeEventListener('mousemove', handleMouseMove)
  }, [mouseX, mouseY])

  const smoothX = useSpring(mouseX, { damping: 50, stiffness: 300, mass: 0.5 })
  const smoothY = useSpring(mouseY, { damping: 50, stiffness: 300, mass: 0.5 })

  return { x: smoothX, y: smoothY }
}

export function HomeBackground() {
  const { x, y } = useMousePosition()
  
  const xBack = useTransform(x, [-1, 1], [-80, 80])
  const yBack = useTransform(y, [-1, 1], [-80, 80])
  const xFront = useTransform(x, [-1, 1], [120, -120])
  const yFront = useTransform(y, [-1, 1], [120, -120])

  return (
    <div className="fixed inset-0 pointer-events-none overflow-hidden z-0 bg-space">
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,_var(--tw-gradient-stops))] from-indigo-electric/10 via-space to-space" />
      
      {/* Floating Rings */}
      <motion.div
        style={{ x: xBack, y: yBack }}
        animate={{ rotate: 360, scale: [1, 1.05, 1] }}
        transition={{ duration: 30, repeat: Infinity, ease: 'linear' }}
        className="absolute -top-1/4 -left-1/4 w-[80vw] h-[80vw] rounded-full border-[2px] border-indigo-electric/20 border-dashed"
      />
      <motion.div
        style={{ x: xFront, y: yFront }}
        animate={{ rotate: -360, scale: [1, 1.1, 1] }}
        transition={{ duration: 40, repeat: Infinity, ease: 'linear' }}
        className="absolute bottom-1/4 right-1/4 w-[40vw] h-[40vw] rounded-full border-[4px] border-teal-cyber/30 shadow-[0_0_50px_rgba(20,184,166,0.2)]"
      />
      
      {/* Solid Spheres */}
      <motion.div
        style={{ x: xFront, y: yFront }}
        animate={{ y: [-30, 30, -30] }}
        transition={{ duration: 8, repeat: Infinity, ease: 'easeInOut' }}
        className="absolute top-1/3 left-1/3 w-32 h-32 rounded-full bg-gradient-to-br from-indigo-electric/40 to-transparent backdrop-blur-md shadow-[0_0_30px_rgba(99,102,241,0.3)]"
      />

      <div className="absolute inset-0 opacity-[0.15]" style={{ backgroundImage: 'radial-gradient(white 1px, transparent 1px)', backgroundSize: '40px 40px' }} />
    </div>
  )
}

export function BotStudioBackground() {
  const { x, y } = useMousePosition()
  
  const xBack = useTransform(x, [-1, 1], [-40, 40])
  const yBack = useTransform(y, [-1, 1], [-40, 40])
  const xFront = useTransform(x, [-1, 1], [150, -150])
  const yFront = useTransform(y, [-1, 1], [150, -150])

  return (
    <div className="fixed inset-0 pointer-events-none overflow-hidden z-0 bg-space">
      {/* Background Grid */}
      <motion.div
        style={{ x: xBack, y: yBack }}
        className="absolute inset-[-10%] opacity-[0.15]"
      >
        <div className="w-full h-full" style={{
            backgroundImage: 'linear-gradient(rgba(34,197,94,0.5) 1px, transparent 1px), linear-gradient(90deg, rgba(34,197,94,0.5) 1px, transparent 1px)',
            backgroundSize: '50px 50px',
        }} />
      </motion.div>

      {/* Floating Triangles */}
      <motion.div
        style={{ x: xFront, y: yFront }}
        className="absolute top-[20%] right-[15%]"
      >
        <motion.div
          animate={{ rotate: 360, y: [-40, 40, -40] }}
          transition={{ duration: 15, repeat: Infinity, ease: 'linear' }}
          className="w-0 h-0 border-l-[60px] border-l-transparent border-r-[60px] border-r-transparent border-b-[104px] border-b-lime-glow/40 drop-shadow-[0_0_20px_rgba(34,197,94,0.4)]"
        />
      </motion.div>

      <motion.div
        style={{ x: xFront, y: yFront }}
        className="absolute bottom-[30%] left-[10%]"
      >
        <motion.div
          animate={{ rotate: -360, x: [-20, 20, -20] }}
          transition={{ duration: 20, repeat: Infinity, ease: 'linear' }}
          className="w-0 h-0 border-l-[40px] border-l-transparent border-r-[40px] border-r-transparent border-t-[70px] border-t-teal-cyber/40 drop-shadow-[0_0_15px_rgba(20,184,166,0.4)]"
        />
      </motion.div>

      {/* Vertical Laser Lines */}
      <motion.div style={{ x: xBack }} className="absolute inset-0">
        <motion.div
          animate={{ y: [0, -500] }}
          transition={{ duration: 10, repeat: Infinity, ease: 'linear' }}
          className="absolute left-[30%] bottom-0 w-[2px] h-[300px] bg-gradient-to-t from-transparent via-lime-glow to-transparent opacity-80"
        />
        <motion.div
          animate={{ y: [0, -500] }}
          transition={{ duration: 15, repeat: Infinity, ease: 'linear', delay: 5 }}
          className="absolute left-[70%] bottom-0 w-[2px] h-[400px] bg-gradient-to-t from-transparent via-teal-cyber to-transparent opacity-80"
        />
      </motion.div>

      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-space/80 to-space" />
    </div>
  )
}

export function AnalyticsBackground() {
  const { x, y } = useMousePosition()
  
  const xBack = useTransform(x, [-1, 1], [-60, 60])
  const yBack = useTransform(y, [-1, 1], [-60, 60])
  const xFront = useTransform(x, [-1, 1], [100, -100])
  const yFront = useTransform(y, [-1, 1], [100, -100])

  return (
    <div className="fixed inset-0 pointer-events-none overflow-hidden z-0 bg-space">
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,_transparent_0%,_var(--tw-gradient-stops))] from-space via-space to-space/90 z-10" />
      
      {/* Floating Diamonds */}
      <motion.div
        style={{ x: xBack, y: yBack }}
        className="absolute top-[15%] left-[20%]"
      >
        <motion.div
          animate={{ rotate: [45, 135, 45], scale: [1, 1.1, 1] }}
          transition={{ duration: 15, repeat: Infinity, ease: 'easeInOut' }}
          className="w-64 h-64 border-[4px] border-teal-cyber/40 rotate-45 shadow-[0_0_30px_rgba(20,184,166,0.3)]"
        />
      </motion.div>

      <motion.div
        style={{ x: xFront, y: yFront }}
        className="absolute bottom-[20%] right-[15%]"
      >
        <motion.div
          animate={{ rotate: [45, -45, 45], y: [-30, 30, -30] }}
          transition={{ duration: 20, repeat: Infinity, ease: 'easeInOut' }}
          className="w-[40vw] h-[40vw] border-[4px] border-indigo-electric/40 rotate-45 flex items-center justify-center shadow-[0_0_50px_rgba(99,102,241,0.2)]"
        >
          <div className="w-[20vw] h-[20vw] border-[3px] border-teal-cyber/50" />
        </motion.div>
      </motion.div>

      {/* Grid Pattern */}
      <motion.div
        className="absolute inset-[-20%] opacity-[0.2]"
        style={{
          x: useTransform(x, [-1, 1], [-30, 30]),
          y: useTransform(y, [-1, 1], [-30, 30]),
          backgroundImage: 'linear-gradient(45deg, rgba(20,184,166,0.3) 1px, transparent 1px), linear-gradient(-45deg, rgba(99,102,241,0.3) 1px, transparent 1px)',
          backgroundSize: '60px 60px',
        }}
      />
    </div>
  )
}

export function ServicesBackground() {
  const { x, y } = useMousePosition()
  
  const xFront = useTransform(x, [-1, 1], [-120, 120])
  const yFront = useTransform(y, [-1, 1], [-120, 120])
  const xBack = useTransform(x, [-1, 1], [60, -60])
  const yBack = useTransform(y, [-1, 1], [60, -60])

  return (
    <div className="fixed inset-0 pointer-events-none overflow-hidden z-0 bg-space">
      {/* Background Shapes (Opposite movement) */}
      <motion.div
        style={{ x: xBack, y: yBack }}
        animate={{ rotate: 360 }}
        transition={{ duration: 100, repeat: Infinity, ease: 'linear' }}
        className="absolute -top-[20vh] -left-[10vw] w-[60vw] h-[60vw] rounded-full border-[3px] border-indigo-electric/30 shadow-[inset_0_0_50px_rgba(99,102,241,0.1)]"
      />
      <motion.div
        style={{ x: xBack, y: yBack }}
        animate={{ rotate: -360 }}
        transition={{ duration: 120, repeat: Infinity, ease: 'linear' }}
        className="absolute -bottom-[30vh] -right-[10vw] w-[70vw] h-[70vw] rounded-full border-[3px] border-purple-600/30 shadow-[inset_0_0_50px_rgba(147,51,234,0.1)]"
      />
      
      {/* Foreground Shapes (Cursor tracking) */}
      <motion.div
        style={{ x: xFront, y: yFront }}
        className="absolute top-[30%] right-[20%]"
      >
        <motion.div
          animate={{ y: [-20, 20, -20], x: [-10, 10, -10], rotate: [45, 90, 45] }}
          transition={{ duration: 8, repeat: Infinity, ease: 'easeInOut' }}
          className="w-40 h-40 rounded-2xl border-[3px] border-indigo-electric/60 bg-indigo-electric/5 shadow-[0_0_30px_rgba(99,102,241,0.3)]"
        />
      </motion.div>
      
      <motion.div
        style={{ x: xFront, y: yFront }}
        className="absolute bottom-[30%] left-[20%]"
      >
        <motion.div
          animate={{ y: [20, -20, 20], x: [10, -10, 10], scale: [1, 1.1, 1] }}
          transition={{ duration: 10, repeat: Infinity, ease: 'easeInOut', delay: 1 }}
          className="w-32 h-32 rounded-full border-[3px] border-teal-cyber/60 bg-teal-cyber/5 shadow-[0_0_30px_rgba(20,184,166,0.3)]"
        />
      </motion.div>
    </div>
  )
}

export function ContactBackground() {
  const { x, y } = useMousePosition()
  
  const xBack = useTransform(x, [-1, 1], [-80, 80])
  const yBack = useTransform(y, [-1, 1], [-80, 80])
  const xFront = useTransform(x, [-1, 1], [150, -150])
  const yFront = useTransform(y, [-1, 1], [150, -150])

  return (
    <div className="fixed inset-0 pointer-events-none overflow-hidden z-0 bg-space">
      {/* Floating Hexagons */}
      <motion.div
        style={{ x: xBack, y: yBack }}
        className="absolute top-1/4 right-[10%]"
      >
        <motion.div
          animate={{ rotate: 360, y: [-40, 40, -40] }}
          transition={{ duration: 20, repeat: Infinity, ease: 'linear' }}
          className="w-48 h-48 border-[4px] border-lime-glow/30 rotate-12 shadow-[0_0_40px_rgba(34,197,94,0.2)]"
          style={{ clipPath: 'polygon(50% 0%, 100% 25%, 100% 75%, 50% 100%, 0% 75%, 0% 25%)' }}
        />
      </motion.div>

      <motion.div
        style={{ x: xFront, y: yFront }}
        className="absolute bottom-[20%] left-[15%]"
      >
        <motion.div
          animate={{ rotate: -360, scale: [1, 1.2, 1] }}
          transition={{ duration: 25, repeat: Infinity, ease: 'linear' }}
          className="w-64 h-64 border-[2px] border-indigo-electric/40 shadow-[0_0_30px_rgba(99,102,241,0.2)] flex items-center justify-center"
          style={{ clipPath: 'polygon(50% 0%, 100% 25%, 100% 75%, 50% 100%, 0% 75%, 0% 25%)' }}
        >
           <div className="w-32 h-32 border-[2px] border-teal-cyber/50" style={{ clipPath: 'polygon(50% 0%, 100% 25%, 100% 75%, 50% 100%, 0% 75%, 0% 25%)' }} />
        </motion.div>
      </motion.div>

      {/* Subtle Polygon Overlay */}
      <div className="absolute inset-0 bg-[url('data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHdpZHRoPSI0IiBoZWlnaHQ9IjQiPgo8cmVjdCB3aWR0aD0iNCIgaGVpZ2h0PSI0IiBmaWxsPSIjZmZmIiBmaWxsLW9wYWNpdHk9IjAuMDIiLz4KPC9zdmc+')] opacity-50 z-10 mix-blend-overlay pointer-events-none" />
      <div className="absolute inset-0 bg-gradient-to-tr from-space via-space/80 to-transparent z-0" />
    </div>
  )
}

export function SkillsBackground() {
  const { x, y } = useMousePosition()
  
  const xBack = useTransform(x, [-1, 1], [-40, 40])
  const yBack = useTransform(y, [-1, 1], [-40, 40])
  const xFront = useTransform(x, [-1, 1], [80, -80])
  const yFront = useTransform(y, [-1, 1], [80, -80])

  return (
    <div className="fixed inset-0 pointer-events-none overflow-hidden z-0 bg-space">
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top_right,_var(--tw-gradient-stops))] from-indigo-electric/10 via-space to-space" />
      
      {/* Floating abstract code/bracket shapes */}
      <motion.div
        style={{ x: xBack, y: yBack }}
        className="absolute top-[10%] left-[10%]"
      >
        <motion.div
          animate={{ rotate: 360, scale: [1, 1.1, 1] }}
          transition={{ duration: 25, repeat: Infinity, ease: 'linear' }}
          className="w-40 h-40 border-[2px] border-indigo-electric/20 rounded-[40%] flex items-center justify-center"
        >
          <div className="w-20 h-20 border-[2px] border-teal-cyber/20 rounded-[40%] animate-[spin_10s_linear_reverse_infinite]" />
        </motion.div>
      </motion.div>

      <motion.div
        style={{ x: xFront, y: yFront }}
        className="absolute bottom-[20%] right-[10%]"
      >
        <motion.div
          animate={{ y: [-30, 30, -30], x: [20, -20, 20] }}
          transition={{ duration: 15, repeat: Infinity, ease: 'easeInOut' }}
          className="w-64 h-64 border border-lime-glow/10 rounded-full flex items-center justify-center relative shadow-[0_0_50px_rgba(34,197,94,0.1)]"
        >
           <div className="absolute w-full h-[1px] bg-gradient-to-r from-transparent via-lime-glow/30 to-transparent rotate-45" />
           <div className="absolute w-full h-[1px] bg-gradient-to-r from-transparent via-lime-glow/30 to-transparent -rotate-45" />
        </motion.div>
      </motion.div>

      {/* Cyber Grid */}
      <motion.div
        className="absolute inset-[-10%] opacity-[0.1]"
        style={{
          x: useTransform(x, [-1, 1], [-20, 20]),
          y: useTransform(y, [-1, 1], [-20, 20]),
          backgroundImage: 'linear-gradient(rgba(20,184,166,0.5) 1px, transparent 1px), linear-gradient(90deg, rgba(20,184,166,0.5) 1px, transparent 1px)',
          backgroundSize: '40px 40px',
        }}
      />
    </div>
  )
}

