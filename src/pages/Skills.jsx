import { motion } from 'framer-motion'
import { Code2, Database, Terminal, Globe, Cpu, Layers } from 'lucide-react'
import { SkillsBackground } from '../components/Backgrounds'

const pageTransition = {
  initial: { opacity: 0, y: 20 },
  animate: { opacity: 1, y: 0, transition: { duration: 0.5, ease: 'easeOut' } },
  exit: { opacity: 0, y: -10, transition: { duration: 0.3 } },
}

const SKILLS = [
  { name: 'React', icon: Globe, color: 'text-indigo-electric', ring: 'border-indigo-electric/30', angle: 0 },
  { name: 'Node.js', icon: Terminal, color: 'text-lime-glow', ring: 'border-lime-glow/30', angle: 45 },
  { name: 'Python', icon: Code2, color: 'text-teal-cyber', ring: 'border-teal-cyber/30', angle: 90 },
  { name: 'MongoDB', icon: Database, color: 'text-lime-glow', ring: 'border-lime-glow/30', angle: 135 },
  { name: 'TensorFlow', icon: Cpu, color: 'text-indigo-electric', ring: 'border-indigo-electric/30', angle: 180 },
  { name: 'Telegram API', icon: Layers, color: 'text-teal-cyber', ring: 'border-teal-cyber/30', angle: 225 },
  { name: 'Express', icon: Terminal, color: 'text-white/80', ring: 'border-white/20', angle: 270 },
  { name: 'MySQL', icon: Database, color: 'text-indigo-electric', ring: 'border-indigo-electric/30', angle: 315 },
]

export default function Skills() {
  return (
    <motion.div {...pageTransition} className="min-h-screen pt-32 pb-20 relative overflow-hidden">
      <SkillsBackground />
      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Header Section */}
        <div className="text-center max-w-3xl mx-auto mb-20">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-teal-cyber/10 border border-teal-cyber/25 mb-6"
          >
            <Cpu size={14} className="text-teal-cyber" />
            <span className="text-xs font-mono text-teal-cyber/90 tracking-wider">TECH STACK ARCHITECTURE</span>
          </motion.div>
          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="font-display font-bold text-4xl sm:text-5xl lg:text-6xl text-white mb-6"
          >
            Web Development <span className="text-gradient-teal">Arsenal</span>
          </motion.h1>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.2 }}
            className="text-white/60 text-lg leading-relaxed"
          >
            A comprehensive suite of modern frameworks, robust backends, and AI-driven tools 
            engineered to build scalable, high-performance web applications.
          </motion.p>
        </div>

        {/* Main Content Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          
          {/* Animated Skills Orbit */}
          <div className="relative h-[400px] sm:h-[500px] flex items-center justify-center">
            {/* Core Center */}
            <motion.div 
              animate={{ rotate: 360 }}
              transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
              className="absolute w-32 h-32 rounded-full border-2 border-dashed border-teal-cyber/30 flex items-center justify-center bg-space shadow-[0_0_40px_rgba(20,184,166,0.15)] z-20"
            >
              <div className="text-center">
                <Code2 className="mx-auto text-teal-cyber mb-1" size={28} />
                <span className="font-mono text-[10px] text-teal-cyber/80">CORE</span>
              </div>
            </motion.div>

            {/* Orbiting Elements */}
            <motion.div 
              animate={{ rotate: -360 }}
              transition={{ duration: 40, repeat: Infinity, ease: "linear" }}
              className="absolute w-full h-full max-w-[400px] max-h-[400px] border border-white/5 rounded-full"
            >
              {SKILLS.map((skill, index) => {
                const radius = 180; // Distance from center
                const rad = (skill.angle * Math.PI) / 180;
                const x = Math.cos(rad) * radius;
                const y = Math.sin(rad) * radius;

                return (
                  <motion.div
                    key={skill.name}
                    className="absolute top-1/2 left-1/2 -ml-8 -mt-8"
                    style={{ x, y }}
                  >
                    <motion.div
                      animate={{ rotate: 360 }}
                      transition={{ duration: 40, repeat: Infinity, ease: "linear" }}
                      className="w-16 h-16 group"
                    >
                      <div className={`w-full h-full rounded-2xl glass-card border ${skill.ring} flex flex-col items-center justify-center gap-1 hover:scale-110 transition-transform duration-300 shadow-[0_0_20px_rgba(0,0,0,0.5)]`}>
                        <skill.icon size={20} className={skill.color} />
                      </div>
                      {/* Tooltip-like label */}
                      <div className="absolute -bottom-6 left-1/2 -translate-x-1/2 opacity-0 group-hover:opacity-100 transition-opacity duration-200 whitespace-nowrap text-xs font-mono text-white/80 bg-space/90 px-2 py-1 rounded border border-white/10">
                        {skill.name}
                      </div>
                    </motion.div>
                  </motion.div>
                );
              })}
            </motion.div>
            
            {/* Background decorative rings */}
            <div className="absolute w-[280px] h-[280px] border border-indigo-electric/10 rounded-full" />
            <div className="absolute w-[450px] h-[450px] border border-white/[0.03] rounded-full" />
          </div>

          {/* Simulated Code Editor / Terminal */}
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, delay: 0.3 }}
            className="glass-card rounded-2xl border border-white/10 overflow-hidden shadow-2xl relative"
          >
            {/* Editor Header */}
            <div className="bg-white/5 px-4 py-3 border-b border-white/5 flex items-center gap-2">
              <div className="flex gap-1.5">
                <div className="w-3 h-3 rounded-full bg-red-500/80" />
                <div className="w-3 h-3 rounded-full bg-yellow-500/80" />
                <div className="w-3 h-3 rounded-full bg-lime-glow/80" />
              </div>
              <div className="ml-4 text-xs font-mono text-white/40">~/yonas-portal/skills.ts</div>
            </div>

            {/* Editor Body with typing effect */}
            <div className="p-6 font-mono text-sm leading-relaxed text-white/70 overflow-hidden relative min-h-[300px]">
              {/* Line numbers */}
              <div className="absolute left-0 top-6 bottom-0 w-12 border-r border-white/5 text-right pr-4 text-white/20 select-none">
                1<br/>2<br/>3<br/>4<br/>5<br/>6<br/>7<br/>8<br/>9<br/>10<br/>11
              </div>
              
              <div className="pl-8">
                <motion.div
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  transition={{ duration: 0.1 }}
                >
                  <span className="text-purple-400">const</span> <span className="text-blue-400">developer</span> = {'{'}
                </motion.div>
                
                <motion.div
                  initial={{ opacity: 0, y: 5 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.5 }}
                  className="pl-4"
                >
                  name: <span className="text-lime-glow">'Yonas W.'</span>,
                </motion.div>
                
                <motion.div
                  initial={{ opacity: 0, y: 5 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 1 }}
                  className="pl-4"
                >
                  role: <span className="text-lime-glow">'Full Stack Engineer'</span>,
                </motion.div>
                
                <motion.div
                  initial={{ opacity: 0, y: 5 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 1.5 }}
                  className="pl-4"
                >
                  skills: [
                </motion.div>
                
                <motion.div
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  transition={{ delay: 2 }}
                  className="pl-8 text-teal-cyber"
                >
                  'React', 'Node.js', 'Python',
                </motion.div>
                
                <motion.div
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  transition={{ delay: 2.5 }}
                  className="pl-8 text-teal-cyber"
                >
                  'MongoDB', 'TensorFlow', 'MySQL'
                </motion.div>
                
                <motion.div
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  transition={{ delay: 3 }}
                  className="pl-4"
                >
                  ],
                </motion.div>

                <motion.div
                  initial={{ opacity: 0, y: 5 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 3.5 }}
                  className="pl-4"
                >
                  status: <span className="text-lime-glow">'Available for Hire'</span>
                </motion.div>

                <motion.div
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  transition={{ delay: 4 }}
                >
                  {'}'}
                </motion.div>

                <motion.div
                  initial={{ opacity: 0 }}
                  animate={{ opacity: [0, 1, 0] }}
                  transition={{ repeat: Infinity, duration: 1, delay: 4.5 }}
                  className="mt-2 w-2 h-4 bg-lime-glow inline-block"
                />
              </div>
            </div>
          </motion.div>

        </div>
      </div>
    </motion.div>
  )
}
