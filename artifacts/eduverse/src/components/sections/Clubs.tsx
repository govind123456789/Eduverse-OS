import { useRef } from 'react';
import { motion, useInView } from 'framer-motion';
import { Music, Activity, Theater, Zap, Bot, Camera, Laptop, Palette, Terminal, User } from 'lucide-react';

const clubs = [
  { name: 'Music', icon: <Music size={32} />, members: 124, color: 'from-blue-500/20 to-blue-600/5', border: 'border-blue-500/30', fill: 'bg-blue-500' },
  { name: 'Dance', icon: <Activity size={32} />, members: 89, color: 'from-rose-500/20 to-rose-600/5', border: 'border-rose-500/30', fill: 'bg-rose-500' },
  { name: 'Drama', icon: <Theater size={32} />, members: 56, color: 'from-amber-500/20 to-amber-600/5', border: 'border-amber-500/30', fill: 'bg-amber-500' },
  { name: 'Debate', icon: <Zap size={32} />, members: 42, color: 'from-yellow-500/20 to-yellow-600/5', border: 'border-yellow-500/30', fill: 'bg-yellow-500' },
  { name: 'Robotics', icon: <Bot size={32} />, members: 156, color: 'from-cyan-500/20 to-cyan-600/5', border: 'border-cyan-500/30', fill: 'bg-cyan-500' },
  { name: 'Photography', icon: <Camera size={32} />, members: 78, color: 'from-purple-500/20 to-purple-600/5', border: 'border-purple-500/30', fill: 'bg-purple-500' },
  { name: 'Hackathon', icon: <Laptop size={32} />, members: 210, color: 'from-emerald-500/20 to-emerald-600/5', border: 'border-emerald-500/30', fill: 'bg-emerald-500' },
  { name: 'Art', icon: <Palette size={32} />, members: 112, color: 'from-pink-500/20 to-pink-600/5', border: 'border-pink-500/30', fill: 'bg-pink-500' },
  { name: 'Coding', icon: <Terminal size={32} />, members: 340, color: 'from-indigo-500/20 to-indigo-600/5', border: 'border-indigo-500/30', fill: 'bg-indigo-500' },
];

export default function Clubs() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-10%" });

  return (
    <section id="clubs" className="py-20 md:py-32 min-h-[100dvh] flex items-center relative z-10" ref={ref}>
      <div className="max-w-7xl mx-auto px-6 md:px-12 w-full">
        
        <div className="text-center mb-12 md:mb-16">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6 }}
          >
            <span className="text-purple-400 font-medium tracking-widest uppercase text-sm mb-4 block">3:30 PM</span>
            <h2 className="text-4xl md:text-6xl font-bold">
              Where Passion Meets <span className="gradient-text">Purpose.</span>
            </h2>
          </motion.div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 md:gap-6">
          {clubs.map((club, i) => (
            <motion.div
              key={club.name}
              initial={{ opacity: 0, y: 30 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.5, delay: i * 0.1 }}
              whileHover={{ y: -5 }}
              className={`glass p-5 md:p-6 rounded-2xl border ${club.border} bg-gradient-to-br ${club.color} group transition-all duration-300 relative overflow-hidden`}
            >
              <div className="flex items-center justify-between mb-4 md:mb-6">
                <div className="group-hover:scale-110 transition-transform duration-300 text-white/80">{club.icon}</div>
                <div className="text-xs md:text-sm text-slate-400 bg-[#050816]/50 px-3 py-1 rounded-full border border-white/5">
                  {club.members} members
                </div>
              </div>
              <h3 className="text-lg md:text-xl font-medium text-white mb-3 md:mb-4">{club.name}</h3>
              
              {/* Progress bar */}
              <div className="h-1.5 w-full bg-[#050816]/50 rounded-full overflow-hidden">
                <motion.div 
                  initial={{ width: 0 }}
                  animate={isInView ? { width: `${Math.min(100, (club.members / 200) * 100)}%` } : {}}
                  transition={{ duration: 1, delay: 0.5 + i * 0.1 }}
                  className={`h-full ${club.fill} shadow-[0_0_10px_rgba(255,255,255,0.2)]`}
                />
              </div>
            </motion.div>
          ))}
        </div>

        {/* Bottom collab status */}
        <motion.div 
          initial={{ opacity: 0 }}
          animate={isInView ? { opacity: 1 } : {}}
          transition={{ delay: 1.5, duration: 1 }}
          className="mt-12 md:mt-16 flex flex-col items-center justify-center"
        >
          <div className="flex -space-x-3 md:-space-x-4 mb-3 md:mb-4">
            {[1,2,3,4].map((i) => (
              <div key={i} className={`w-8 h-8 md:w-10 md:h-10 rounded-full border-2 border-[#050816] bg-gradient-to-br from-violet-500 to-cyan-500 flex items-center justify-center text-slate-300 shadow-lg z-${10-i}`}>
                <User size={14} />
              </div>
            ))}
          </div>
          <p className="text-slate-400 text-xs md:text-sm text-center">257 students collaborating across clubs right now</p>
        </motion.div>

      </div>
    </section>
  );
}
