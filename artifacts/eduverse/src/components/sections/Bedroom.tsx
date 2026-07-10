import { useRef } from 'react';
import { motion, useInView } from 'framer-motion';
import { Footprints, Briefcase, Droplets, BookOpen, Apple, Bus, Check } from 'lucide-react';

export default function Bedroom() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-15%" });

  const checklist = [
    { icon: <Footprints size={20} />, label: "Shoes", id: 1 },
    { icon: <Briefcase size={20} />, label: "Bag", id: 2 },
    { icon: <Droplets size={20} />, label: "Water", id: 3 },
    { icon: <BookOpen size={20} />, label: "Books", id: 4 },
    { icon: <Apple size={20} />, label: "Lunch", id: 5 },
  ];

  return (
    <section id="bedroom" className="py-20 md:py-32 min-h-[100dvh] flex items-center relative z-10" ref={ref}>
      <div className="max-w-7xl mx-auto px-6 md:px-12 w-full grid grid-cols-1 md:grid-cols-2 gap-12 md:gap-24 items-center">
        
        {/* Left Column: Visuals */}
        <div className="relative aspect-square md:aspect-[4/5] rounded-[2rem] overflow-hidden glass border-white/10 group w-full max-w-[500px] mx-auto order-2 md:order-1">
          {/* Background Room */}
          <div className="absolute inset-0 bg-[#0a0a0a]" />
          
          {/* Window / Sunrise */}
          <div className="absolute top-8 md:top-12 left-1/2 -translate-x-1/2 w-40 h-56 md:w-64 md:h-80 rounded-t-full border-4 border-[#1a1a1a] overflow-hidden bg-slate-900">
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
          <div className="absolute top-6 left-6 md:top-8 md:left-8">
            <motion.div 
              initial={{ opacity: 0, x: -20 }}
              animate={isInView ? { opacity: 1, x: 0 } : {}}
              transition={{ delay: 0.3 }}
              className="text-4xl md:text-5xl font-light tracking-wider font-mono text-slate-300"
            >
              06<motion.span 
                  animate={{ opacity: [1, 0.2, 1] }} 
                  transition={{ duration: 2, repeat: Infinity }}
                  className="text-violet-500"
                >:</motion.span>45
            </motion.div>
          </div>

          {/* Checklist */}
          <div className="absolute bottom-6 left-6 right-6 md:bottom-8 md:left-8 md:right-8 p-5 md:p-6 glass-strong rounded-2xl shadow-2xl">
            <h3 className="text-xs md:text-sm font-medium text-slate-400 mb-3 md:mb-4 uppercase tracking-widest">Morning Checklist</h3>
            <div className="space-y-2.5 md:space-y-3">
              {checklist.map((item, index) => (
                <motion.div 
                  key={item.id}
                  initial={{ opacity: 0, x: -20 }}
                  animate={isInView ? { opacity: 1, x: 0 } : {}}
                  transition={{ delay: 1 + index * 0.2 }}
                  className="flex items-center justify-between"
                >
                  <div className="flex items-center gap-3">
                    <span className="text-lg md:text-xl">{item.icon}</span>
                    <span className="text-sm md:text-base text-slate-200">{item.label}</span>
                  </div>
                  <motion.div 
                    initial={{ scale: 0 }}
                    animate={isInView ? { scale: 1 } : {}}
                    transition={{ delay: 1.4 + index * 0.2, type: "spring" }}
                    className="w-4 h-4 md:w-5 md:h-5 rounded-full bg-emerald-500/20 border border-emerald-500 flex items-center justify-center text-emerald-400"
                  >
                    <Check size={12} strokeWidth={3} />
                  </motion.div>
                </motion.div>
              ))}
            </div>
          </div>
        </div>

        {/* Right Column: Text */}
        <div className="order-1 md:order-2">
          <motion.h2 
            initial={{ opacity: 0, y: 30 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6 }}
            className="text-4xl md:text-6xl font-bold mb-4 md:mb-6"
          >
            Good Morning.
          </motion.h2>
          
          <motion.p 
            initial={{ opacity: 0, y: 30 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="text-lg md:text-xl text-slate-400 mb-8 md:mb-12"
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
            <div className="absolute -left-2 md:-left-4 -top-4 w-[calc(100%+1rem)] max-w-sm h-40 border border-white/5 rounded-[2rem] pointer-events-none hidden sm:block" />
            
            <div className="glass p-4 md:p-5 rounded-2xl border-l-4 border-l-violet-500 relative z-10 w-full max-w-sm">
              <div className="flex items-center gap-4 mb-2">
                <div className="w-10 h-10 rounded-full bg-violet-500/20 flex items-center justify-center shrink-0">
                  <Bus size={20} className="text-violet-400" />
                </div>
                <div>
                  <h4 className="font-semibold text-white text-sm md:text-base">Transport Alert</h4>
                  <p className="text-xs md:text-sm text-slate-400">Bus arriving in 2 minutes</p>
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
            
            <div className="mt-4 flex items-center gap-2 text-xs md:text-sm text-slate-500 px-2 md:px-0">
              <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
              Parent app synced
            </div>
          </motion.div>
        </div>

      </div>
    </section>
  );
}
