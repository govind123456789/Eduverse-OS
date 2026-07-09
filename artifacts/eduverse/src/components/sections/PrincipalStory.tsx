import { useRef } from 'react';
import { motion, useInView } from 'framer-motion';

export default function PrincipalStory() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-20%" });

  const kpis = [
    { label: 'Attendance', value: '94.2%', trend: '+1.2%', color: 'emerald' },
    { label: 'Academic Score', value: '87.3', trend: '+2.4', color: 'violet' },
    { label: 'Fee Collection', value: '₹2.4M', trend: '98%', color: 'cyan' },
    { label: 'Transport On-Time', value: '98%', trend: 'Optimum', color: 'emerald' },
    { label: 'Energy Saved', value: '23%', trend: '-4kW', color: 'amber' },
    { label: 'Security Alerts', value: '0', trend: 'Clear', color: 'emerald' },
  ];

  return (
    <section id="principal" className="py-20 md:py-32 min-h-[100dvh] flex items-center relative z-10" ref={ref}>
      <div className="max-w-7xl mx-auto px-6 md:px-12 w-full">
        
        <div className="text-center mb-10 md:mb-16 relative z-20">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6 }}
          >
            <span className="text-emerald-400 font-medium tracking-widest uppercase text-sm mb-4 block">5:00 PM</span>
            <h2 className="text-4xl md:text-6xl font-bold">
              One Intelligent <br className="hidden sm:block" />
              <span className="gradient-text">School.</span>
            </h2>
          </motion.div>
        </div>

        <div className="relative w-full h-auto min-h-[400px] md:h-[600px] flex flex-col md:flex-row items-center justify-center pt-24 md:pt-0">
          
          {/* Background Digital Twin (Isometric) */}
          <div className="absolute inset-0 flex items-center justify-center perspective-[1000px] pointer-events-none opacity-40 md:opacity-100 mt-[-100px] md:mt-0">
            <motion.div 
              initial={{ rotateX: 60, rotateZ: -45, scale: 0.8, opacity: 0 }}
              animate={isInView ? { rotateX: 60, rotateZ: -45, scale: 1, opacity: 1 } : {}}
              transition={{ duration: 1.5, ease: "easeOut" }}
              style={{ transformStyle: 'preserve-3d' }}
              className="relative w-full max-w-[280px] sm:max-w-[384px] aspect-square border border-emerald-500/20"
            >
              {/* Grid */}
              <div className="absolute inset-0 bg-[linear-gradient(rgba(16,185,129,0.1)_1px,transparent_1px),linear-gradient(90deg,rgba(16,185,129,0.1)_1px,transparent_1px)] bg-[size:24px_24px] sm:bg-[size:32px_32px]" />
              
              {/* Building Blocks */}
              <motion.div 
                animate={{ translateZ: [0, 30, 0] }} transition={{ duration: 4, repeat: Infinity }}
                className="absolute top-[10%] left-[10%] w-1/4 h-[35%] bg-violet-500/30 border border-violet-400/50 backdrop-blur-sm" 
              />
              <motion.div 
                animate={{ translateZ: [0, 50, 0] }} transition={{ duration: 5, repeat: Infinity, delay: 1 }}
                className="absolute top-[20%] right-[15%] w-[35%] h-[25%] bg-cyan-500/30 border border-cyan-400/50 backdrop-blur-sm" 
              />
              <motion.div 
                animate={{ translateZ: [0, 20, 0] }} transition={{ duration: 3, repeat: Infinity, delay: 0.5 }}
                className="absolute bottom-[20%] left-[25%] w-[20%] h-[20%] bg-emerald-500/30 border border-emerald-400/50 backdrop-blur-sm shadow-[0_0_30px_rgba(16,185,129,0.4)]" 
              />

              {/* Data streams overlay */}
              <div className="absolute top-0 bottom-0 left-1/2 w-[2px] bg-emerald-400 shadow-[0_0_10px_#10b981] -translate-x-1/2 overflow-hidden">
                <div className="absolute top-0 left-0 w-full h-8 bg-white/80 blur-[2px]" style={{ animation: 'dataStream 2s linear infinite' }} />
              </div>
            </motion.div>
          </div>

          {/* Foreground Dashboard UI */}
          <div className="relative z-10 w-full max-w-4xl grid grid-cols-2 lg:grid-cols-3 gap-3 sm:gap-4 md:gap-6 mt-16 md:mt-0">
            {kpis.map((kpi, i) => (
              <motion.div
                key={kpi.label}
                initial={{ opacity: 0, scale: 0.9, y: 20 }}
                animate={isInView ? { opacity: 1, scale: 1, y: 0 } : {}}
                transition={{ duration: 0.4, delay: 0.8 + i * 0.1 }}
                className={`glass p-4 sm:p-5 md:p-6 rounded-xl md:rounded-2xl border-l-4 border-${kpi.color}-500 hover:bg-white/5 transition-colors cursor-default backdrop-blur-xl shadow-2xl overflow-hidden`}
              >
                <p className="text-[10px] sm:text-xs md:text-sm text-slate-400 uppercase tracking-wider mb-1 sm:mb-2 font-medium truncate">{kpi.label}</p>
                <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-1 sm:gap-0">
                  <span className="text-2xl sm:text-3xl font-light text-white font-mono leading-none">{kpi.value}</span>
                  <span className={`text-[10px] sm:text-xs font-medium text-${kpi.color}-400 mb-0 sm:mb-1`}>{kpi.trend}</span>
                </div>
              </motion.div>
            ))}
          </div>

        </div>

      </div>
    </section>
  );
}
