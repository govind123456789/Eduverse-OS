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
    <section id="principal" className="py-32 min-h-[100dvh] flex items-center relative z-10" ref={ref}>
      <div className="max-w-7xl mx-auto px-6 md:px-12 w-full">
        
        <div className="text-center mb-16 relative z-20">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6 }}
          >
            <span className="text-emerald-400 font-medium tracking-widest uppercase text-sm mb-4 block">5:00 PM</span>
            <h2 className="text-4xl md:text-6xl font-bold">
              One Intelligent <span className="gradient-text">School.</span>
            </h2>
          </motion.div>
        </div>

        <div className="relative w-full h-[600px] flex items-center justify-center">
          
          {/* Background Digital Twin (Isometric) */}
          <div className="absolute inset-0 flex items-center justify-center perspective-[1000px] pointer-events-none opacity-50 md:opacity-100">
            <motion.div 
              initial={{ rotateX: 60, rotateZ: -45, scale: 0.8, opacity: 0 }}
              animate={isInView ? { rotateX: 60, rotateZ: -45, scale: 1, opacity: 1 } : {}}
              transition={{ duration: 1.5, ease: "easeOut" }}
              style={{ transformStyle: 'preserve-3d' }}
              className="relative w-96 h-96 border border-emerald-500/20"
            >
              {/* Grid */}
              <div className="absolute inset-0 bg-[linear-gradient(rgba(16,185,129,0.1)_1px,transparent_1px),linear-gradient(90deg,rgba(16,185,129,0.1)_1px,transparent_1px)] bg-[size:32px_32px]" />
              
              {/* Building Blocks */}
              <motion.div 
                animate={{ translateZ: [0, 40, 0] }} transition={{ duration: 4, repeat: Infinity }}
                className="absolute top-8 left-8 w-24 h-32 bg-violet-500/30 border border-violet-400/50 backdrop-blur-sm" 
              />
              <motion.div 
                animate={{ translateZ: [0, 60, 0] }} transition={{ duration: 5, repeat: Infinity, delay: 1 }}
                className="absolute top-16 right-16 w-32 h-24 bg-cyan-500/30 border border-cyan-400/50 backdrop-blur-sm" 
              />
              <motion.div 
                animate={{ translateZ: [0, 20, 0] }} transition={{ duration: 3, repeat: Infinity, delay: 0.5 }}
                className="absolute bottom-16 left-24 w-20 h-20 bg-emerald-500/30 border border-emerald-400/50 backdrop-blur-sm shadow-[0_0_30px_rgba(16,185,129,0.4)]" 
              />

              {/* Data streams overlay */}
              <div className="absolute top-0 bottom-0 left-1/2 w-[2px] bg-emerald-400 shadow-[0_0_10px_#10b981] -translate-x-1/2" style={{ animation: 'dataStream 2s linear infinite' }} />
            </motion.div>
          </div>

          {/* Foreground Dashboard UI */}
          <div className="relative z-10 w-full max-w-4xl grid grid-cols-2 md:grid-cols-3 gap-4 md:gap-6 mt-32 md:mt-0">
            {kpis.map((kpi, i) => (
              <motion.div
                key={kpi.label}
                initial={{ opacity: 0, scale: 0.9, y: 20 }}
                animate={isInView ? { opacity: 1, scale: 1, y: 0 } : {}}
                transition={{ duration: 0.4, delay: 0.8 + i * 0.1 }}
                className={`glass p-6 rounded-2xl border-l-4 border-${kpi.color}-500 hover:bg-white/5 transition-colors cursor-default backdrop-blur-xl shadow-2xl`}
              >
                <p className="text-sm text-slate-400 uppercase tracking-wider mb-2 font-medium">{kpi.label}</p>
                <div className="flex items-end justify-between">
                  <span className="text-3xl font-light text-white font-mono">{kpi.value}</span>
                  <span className={`text-xs font-medium text-${kpi.color}-400 mb-1`}>{kpi.trend}</span>
                </div>
              </motion.div>
            ))}
          </div>

        </div>

      </div>
    </section>
  );
}
