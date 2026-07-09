import { useRef, useEffect, useState } from 'react';
import { motion, useInView } from 'framer-motion';
import { School } from 'lucide-react';

export default function Attendance() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-20%" });
  const [scanState, setScanState] = useState<'idle' | 'scanning' | 'success'>('idle');

  useEffect(() => {
    if (!isInView) return;
    
    const runScan = async () => {
      await new Promise(r => setTimeout(r, 1000));
      setScanState('scanning');
      
      await new Promise(r => setTimeout(r, 2500));
      setScanState('success');
    };
    
    runScan();
  }, [isInView]);

  return (
    <section id="attendance" className="py-20 md:py-32 min-h-[100dvh] flex items-center relative z-10" ref={ref}>
      <div className="max-w-7xl mx-auto px-6 md:px-12 w-full">
        
        <div className="text-center mb-12 md:mb-16">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6 }}
          >
            <span className="text-emerald-400 font-medium tracking-widest uppercase text-sm mb-4 block">8:05 AM</span>
            <h2 className="text-4xl md:text-6xl font-bold">
              One Look. <br className="hidden sm:block" />
              <span className="text-slate-400">Everything Updates.</span>
            </h2>
          </motion.div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 items-center max-w-5xl mx-auto">
          
          {/* Center: Face Scanner (Shown First on Mobile) */}
          <motion.div 
            initial={{ opacity: 0, scale: 0.9 }}
            animate={isInView ? { opacity: 1, scale: 1 } : {}}
            transition={{ duration: 0.8 }}
            className="order-1 md:order-2 z-10 max-w-[280px] md:max-w-full mx-auto w-full"
          >
            <div className="relative aspect-[3/4] bg-[#0a0a0a] rounded-3xl border border-white/10 overflow-hidden shadow-[0_0_100px_rgba(16,185,129,0.1)]">
              {/* Corner brackets */}
              <div className="absolute top-6 left-6 w-6 h-6 md:w-8 md:h-8 border-t-2 border-l-2 border-white/30" />
              <div className="absolute top-6 right-6 w-6 h-6 md:w-8 md:h-8 border-t-2 border-r-2 border-white/30" />
              <div className="absolute bottom-6 left-6 w-6 h-6 md:w-8 md:h-8 border-b-2 border-l-2 border-white/30" />
              <div className="absolute bottom-6 right-6 w-6 h-6 md:w-8 md:h-8 border-b-2 border-r-2 border-white/30" />

              {/* Scanning state */}
              {scanState === 'scanning' && (
                <>
                  <div className="absolute inset-0 bg-emerald-500/5" />
                  <div className="absolute left-0 right-0 h-1 bg-emerald-500/80 blur-[2px] shadow-[0_0_10px_rgba(16,185,129,1)]" style={{ animation: 'scanLine 2s linear infinite' }} />
                  
                  {/* Face landmark dots */}
                  <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-24 h-32 md:w-32 md:h-40">
                    {[...Array(12)].map((_, i) => (
                      <motion.div 
                        key={i}
                        initial={{ opacity: 0, scale: 0 }}
                        animate={{ opacity: 1, scale: 1 }}
                        transition={{ delay: Math.random() * 1.5 }}
                        className="absolute w-1 h-1 bg-emerald-400 rounded-full"
                        style={{
                          left: `${Math.random() * 100}%`,
                          top: `${Math.random() * 100}%`
                        }}
                      />
                    ))}
                  </div>
                </>
              )}

              {/* Success state */}
              {scanState === 'success' && (
                <motion.div 
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  className="absolute inset-0 bg-emerald-500/10 flex flex-col items-center justify-center p-6 border-4 border-emerald-500/50 rounded-3xl"
                >
                  <motion.div 
                    initial={{ scale: 0 }}
                    animate={{ scale: 1 }}
                    transition={{ type: "spring" }}
                    className="w-12 h-12 md:w-16 md:h-16 rounded-full bg-emerald-500 text-white flex items-center justify-center text-xl md:text-2xl mb-4 md:mb-6 shadow-[0_0_30px_rgba(16,185,129,0.5)]"
                  >
                    ✓
                  </motion.div>
                  <h4 className="text-lg md:text-xl font-medium text-white text-center">Aarav Kumar</h4>
                  <p className="text-emerald-400 font-mono text-xs md:text-sm mt-2">ID: EV-8B-42</p>
                  <div className="mt-6 md:mt-8 text-[10px] md:text-xs text-slate-400 tracking-widest uppercase">Identity Verified</div>
                </motion.div>
              )}
            </div>
          </motion.div>

          {/* Left: Teacher Dashboard */}
          <motion.div 
            initial={{ opacity: 0, x: -30 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="glass p-5 md:p-6 rounded-[2rem] order-2 md:order-1 relative"
          >
            <h3 className="text-slate-400 text-xs md:text-sm mb-4 md:mb-6 uppercase tracking-wider font-medium">Class 8B Attendance</h3>
            
            <div className="flex items-end gap-3 md:gap-4 mb-6 md:mb-8">
              <div className="text-5xl md:text-6xl font-light text-white font-mono">
                {scanState === 'success' ? '28' : '27'}
              </div>
              <div className="text-lg md:text-xl text-slate-500 mb-2">/ 30</div>
            </div>
            
            <div className="space-y-3">
              {[1, 2].map(i => (
                <div key={i} className="flex items-center gap-3">
                  <div className="w-6 h-6 md:w-8 md:h-8 rounded-full bg-slate-800" />
                  <div className="h-1.5 md:h-2 w-20 md:w-24 bg-slate-800 rounded-full" />
                  <div className="ml-auto w-1.5 h-1.5 md:w-2 md:h-2 rounded-full bg-emerald-500" />
                </div>
              ))}
              {scanState === 'success' && (
                <motion.div 
                  initial={{ opacity: 0, height: 0 }}
                  animate={{ opacity: 1, height: 'auto' }}
                  className="flex items-center gap-3 pt-2"
                >
                  <div className="w-6 h-6 md:w-8 md:h-8 rounded-full bg-emerald-500/20 flex items-center justify-center text-[10px] md:text-xs border border-emerald-500/50 text-emerald-400 shrink-0">AK</div>
                  <div className="text-xs md:text-sm font-medium text-white truncate">Aarav Kumar</div>
                  <div className="ml-auto text-[10px] md:text-xs text-emerald-400 shrink-0">Present</div>
                </motion.div>
              )}
            </div>
            
            {/* Connecting line to center */}
            <div className="hidden md:block absolute top-1/2 -right-8 w-8 h-[2px] bg-emerald-500/30" />
          </motion.div>

          {/* Right: Parent App */}
          <motion.div 
            initial={{ opacity: 0, x: 30 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.4 }}
            className="glass p-5 md:p-6 rounded-[2rem] order-3 relative"
          >
             {/* Connecting line to center */}
             <div className="hidden md:block absolute top-1/2 -left-8 w-8 h-[2px] bg-emerald-500/30" />

            <h3 className="text-slate-400 text-xs md:text-sm mb-4 md:mb-6 uppercase tracking-wider font-medium">Parent App</h3>
            
            <div className="relative h-40 md:h-48">
              {scanState === 'success' ? (
                <motion.div 
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="absolute inset-0 bg-white/5 rounded-2xl p-4 md:p-5 border border-white/10"
                >
                  <div className="flex items-center gap-3 mb-3 md:mb-4">
                    <div className="w-8 h-8 md:w-10 md:h-10 rounded-full bg-emerald-500/20 text-emerald-400 flex items-center justify-center shrink-0">
                      <School size={20} />
                    </div>
                    <div>
                      <div className="text-xs md:text-sm font-medium text-white">Safe Arrival</div>
                      <div className="text-[10px] md:text-xs text-slate-400">Just now</div>
                    </div>
                  </div>
                  <p className="text-xs md:text-sm text-slate-300">Aarav has reached school and attendance is marked for the day.</p>
                </motion.div>
              ) : (
                <div className="absolute inset-0 flex items-center justify-center text-xs md:text-sm text-slate-500">
                  Waiting for update...
                </div>
              )}
            </div>
          </motion.div>

        </div>

      </div>
    </section>
  );
}
