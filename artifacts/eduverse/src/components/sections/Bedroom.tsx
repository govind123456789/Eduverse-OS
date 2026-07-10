import { useRef } from 'react';
import { motion, useInView } from 'framer-motion';

export default function Bedroom() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-15%" });

  const checklist = [
    { icon: "👟", label: "Shoes", id: 1 },
    { icon: "🎒", label: "Bag", id: 2 },
    { icon: "💧", label: "Water", id: 3 },
    { icon: "📚", label: "Books", id: 4 },
    { icon: "🍎", label: "Lunch", id: 5 },
  ];

  return (
    <section id="bedroom" className="py-32 min-h-[100dvh] flex items-center relative z-10" ref={ref}>
      <div className="max-w-7xl mx-auto px-6 md:px-12 w-full grid grid-cols-1 md:grid-cols-2 gap-16 md:gap-24 items-center">
        
        {/* Left Column: Visuals */}
        <div className="relative aspect-square md:aspect-[4/5] rounded-[2rem] overflow-hidden glass border-white/10 group">
          {/* Background Room */}
          <div className="absolute inset-0 bg-[#0a0a0a]" />
          
          {/* Window / Sunrise */}
          <div className="absolute top-12 left-1/2 -translate-x-1/2 w-48 h-64 md:w-64 md:h-80 rounded-t-full border-4 border-[#1a1a1a] overflow-hidden bg-slate-900">
            <motion.div 
              initial={{ y: '100%', opacity: 0 }}
              animate={isInView ? { y: '30%', opacity: 1 } : { y: '100%', opacity: 0 }}
              transition={{ duration: 2, ease: "easeOut", delay: 0.5 }}
              className="absolute inset-0 bg-[radial-gradient(circle_at_center,_var(--tw-gradient-stops))] from-orange-500/80 via-rose-500/40 to-transparent blur-md"
            />
            {/* Window bars */}
            <div className="absolute top-0 bottom-0 left-1/2 w-1 bg-[#1a1a1a] -translate-x-1/2" />
            <div className="absolute top-1/2 left-0 right-0 h-1 bg-[#1a1a1a] -translate-y-1/2" />
          </div>

          {/* Clock */}
          <div className="absolute top-8 left-8">
            <motion.div 
              initial={{ opacity: 0, x: -20 }}
              animate={isInView ? { opacity: 1, x: 0 } : {}}
              transition={{ delay: 0.3 }}
              className="text-5xl font-light tracking-wider font-mono text-slate-300"
            >
              06<motion.span 
                  animate={{ opacity: [1, 0.2, 1] }} 
                  transition={{ duration: 2, repeat: Infinity }}
                  className="text-violet-500"
                >:</motion.span>45
            </motion.div>
          </div>

          {/* Checklist */}
          <div className="absolute bottom-8 left-8 right-8 p-6 glass-strong rounded-2xl shadow-2xl">
            <h3 className="text-sm font-medium text-slate-400 mb-4 uppercase tracking-widest">Morning Checklist</h3>
            <div className="space-y-3">
              {checklist.map((item, index) => (
                <motion.div 
                  key={item.id}
                  initial={{ opacity: 0, x: -20 }}
                  animate={isInView ? { opacity: 1, x: 0 } : {}}
                  transition={{ delay: 1 + index * 0.2 }}
                  className="flex items-center justify-between"
                >
                  <div className="flex items-center gap-3">
                    <span className="text-xl">{item.icon}</span>
                    <span className="text-slate-200">{item.label}</span>
                  </div>
                  <motion.div 
                    initial={{ scale: 0 }}
                    animate={isInView ? { scale: 1 } : {}}
                    transition={{ delay: 1.4 + index * 0.2, type: "spring" }}
                    className="w-5 h-5 rounded-full bg-emerald-500/20 border border-emerald-500 flex items-center justify-center text-emerald-400 text-xs"
                  >
                    ✓
                  </motion.div>
                </motion.div>
              ))}
            </div>
          </div>
        </div>

        {/* Right Column: Text */}
        <div>
          <motion.h2 
            initial={{ opacity: 0, y: 30 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6 }}
            className="text-4xl md:text-6xl font-bold mb-6"
          >
            Good Morning.
          </motion.h2>
          
          <motion.p 
            initial={{ opacity: 0, y: 30 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="text-xl text-slate-400 mb-12"
          >
            A new school day begins. EduVerse ensures that everything is packed, schedules are synced, and the morning runs seamlessly.
          </motion.p>

          <motion.div 
            initial={{ opacity: 0, y: 30 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.4 }}
            className="relative"
          >
            {/* Phone Mockup Outline */}
            <div className="absolute -left-4 -top-4 w-72 h-40 border border-white/5 rounded-[2rem] pointer-events-none" />
            
            <div className="glass p-5 rounded-2xl border-l-4 border-l-violet-500 relative z-10 max-w-sm">
              <div className="flex items-center gap-4 mb-2">
                <div className="w-10 h-10 rounded-full bg-violet-500/20 flex items-center justify-center text-xl">
                  🚌
                </div>
                <div>
                  <h4 className="font-semibold text-white">Transport Alert</h4>
                  <p className="text-sm text-slate-400">Bus arriving in 2 minutes</p>
                </div>
              </div>
              <div className="w-full bg-white/5 rounded-full h-1.5 mt-4 overflow-hidden">
                <motion.div 
                  initial={{ width: 0 }}
                  animate={isInView ? { width: '80%' } : {}}
                  transition={{ duration: 3, delay: 1 }}
                  className="bg-violet-500 h-full rounded-full glow-purple"
                />
              </div>
            </div>
            
            <div className="mt-4 flex items-center gap-2 text-sm text-slate-500">
              <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
              Parent app synced
            </div>
          </motion.div>
        </div>

      </div>
    </section>
  );
}
