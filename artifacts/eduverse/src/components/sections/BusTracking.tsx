import { useRef, useState, useEffect } from 'react';
import { motion, useInView, AnimatePresence } from 'framer-motion';
import { Check, Bus, School } from 'lucide-react';

export default function BusTracking() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-20%" });
  const [activeStep, setActiveStep] = useState(0);

  useEffect(() => {
    if (!isInView) return;
    
    const sequence = async () => {
      // Step 0: Initial map
      await new Promise(r => setTimeout(r, 1000));
      setActiveStep(1); // Boarded
      
      await new Promise(r => setTimeout(r, 2000));
      setActiveStep(2); // In transit
      
      await new Promise(r => setTimeout(r, 3500));
      setActiveStep(3); // Arrived
    };
    
    sequence();
  }, [isInView]);

  return (
    <section id="bus" className="py-20 md:py-32 min-h-[100dvh] flex items-center relative z-10" ref={ref}>
      <div className="max-w-7xl mx-auto px-6 md:px-12 w-full overflow-hidden md:overflow-visible">
        
        <div className="text-center mb-12 md:mb-16">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6 }}
          >
            <span className="text-cyan-400 font-medium tracking-widest uppercase text-sm mb-4 block">7:00 AM</span>
            <h2 className="text-4xl md:text-6xl font-bold">
              Every Child Arrives <span className="gradient-text-cool">Safely.</span>
            </h2>
          </motion.div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-24 items-center">
          
          {/* Left: Map Visualization */}
          <motion.div 
            initial={{ opacity: 0, scale: 0.95 }}
            animate={isInView ? { opacity: 1, scale: 1 } : {}}
            transition={{ duration: 0.8 }}
            className="relative aspect-square md:aspect-[4/3] w-full max-w-lg mx-auto rounded-[2rem] glass overflow-hidden"
          >
            {/* Grid Pattern */}
            <div className="absolute inset-0 bg-[linear-gradient(rgba(255,255,255,0.03)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.03)_1px,transparent_1px)] bg-[size:40px_40px]" />
            
            {/* Route Path (SVG) */}
            <svg className="absolute inset-0 w-full h-full" viewBox="0 0 100 100" preserveAspectRatio="none">
              <path 
                d="M 20 80 L 20 50 C 20 40 30 40 40 40 L 60 40 C 70 40 80 30 80 20" 
                fill="none" 
                stroke="rgba(255,255,255,0.1)" 
                strokeWidth="2" 
                strokeDasharray="4 4"
              />
              <motion.path 
                d="M 20 80 L 20 50 C 20 40 30 40 40 40 L 60 40 C 70 40 80 30 80 20" 
                fill="none" 
                stroke="#06B6D4" 
                strokeWidth="2" 
                initial={{ pathLength: 0 }}
                animate={
                  activeStep === 0 ? { pathLength: 0 } :
                  activeStep === 1 ? { pathLength: 0 } :
                  activeStep === 2 ? { pathLength: 0.5 } :
                  { pathLength: 1 }
                }
                transition={{ duration: 2, ease: "linear" }}
                className="drop-shadow-[0_0_8px_rgba(6,182,212,0.8)]"
              />
            </svg>

            {/* Stops */}
            <div className="absolute top-[80%] left-[20%] w-4 h-4 bg-[#050816] border-2 border-white rounded-full -translate-x-1/2 -translate-y-1/2 z-10" />
            <div className="absolute top-[20%] left-[80%] w-6 h-6 bg-cyan-500/20 border-2 border-cyan-500 rounded-full -translate-x-1/2 -translate-y-1/2 flex items-center justify-center z-10">
              <div className="w-2 h-2 bg-cyan-500 rounded-full glow-cyan" />
            </div>

            {/* Animated Bus Dot */}
            <motion.div 
              className="absolute w-6 h-6 md:w-8 md:h-8 -translate-x-1/2 -translate-y-1/2 z-20 flex items-center justify-center"
              initial={{ top: '80%', left: '20%' }}
              animate={
                activeStep === 0 ? { top: '80%', left: '20%' } :
                activeStep === 1 ? { top: '80%', left: '20%' } :
                activeStep === 2 ? { top: '40%', left: '50%' } :
                { top: '20%', left: '80%' }
              }
              transition={{ duration: 2, ease: "linear" }}
            >
              <div className="w-3 h-3 md:w-4 md:h-4 bg-cyan-400 rounded-full glow-cyan relative">
                <div className="absolute inset-0 rounded-full bg-cyan-400 animate-ping opacity-50" />
              </div>
            </motion.div>

            {/* Overlay stats */}
            <div className="absolute bottom-4 left-4 right-4 md:bottom-6 md:left-6 md:right-6 flex justify-between gap-2">
              <div className="glass-strong px-3 py-1.5 md:px-4 md:py-2 rounded-xl text-[10px] md:text-xs font-mono text-cyan-300">SPEED: 42 KM/H</div>
              <div className="glass-strong px-3 py-1.5 md:px-4 md:py-2 rounded-xl text-[10px] md:text-xs font-mono text-cyan-300">ETA: 7:24 AM</div>
            </div>
          </motion.div>

          {/* Right: Notifications */}
          <div className="relative">
            <div className="absolute left-4 md:left-6 top-0 bottom-0 w-0.5 bg-gradient-to-b from-emerald-500 via-cyan-500 to-violet-500 opacity-20" />
            
            <div className="space-y-4 md:space-y-6 relative z-10 ml-1 md:ml-0">
              {/* Notif 1 */}
              <AnimatePresence>
                {activeStep >= 1 && (
                  <motion.div 
                    initial={{ opacity: 0, x: 50 }}
                    animate={{ opacity: 1, x: 0 }}
                    className="flex gap-4 md:gap-6 items-center"
                  >
                    <div className="w-10 h-10 md:w-12 md:h-12 rounded-full bg-emerald-500/20 border border-emerald-500 flex items-center justify-center z-10 shrink-0">
                      <Check size={20} className="text-emerald-400" />
                    </div>
                    <div className="glass p-4 md:p-5 rounded-2xl flex-1 border-emerald-500/30">
                      <h4 className="text-white font-medium text-sm md:text-base">Child Boarded</h4>
                      <p className="text-slate-400 text-xs md:text-sm mt-1">Aarav checked in on Bus #42</p>
                      <div className="text-[10px] md:text-xs text-emerald-400 mt-2 font-mono">07:05 AM</div>
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>

              {/* Notif 2 */}
              <AnimatePresence>
                {activeStep >= 2 && (
                  <motion.div 
                    initial={{ opacity: 0, x: 50 }}
                    animate={{ opacity: 1, x: 0 }}
                    className="flex gap-4 md:gap-6 items-center"
                  >
                    <div className="w-10 h-10 md:w-12 md:h-12 rounded-full bg-cyan-500/20 border border-cyan-500 flex items-center justify-center z-10 shrink-0">
                      <Bus size={20} className="text-cyan-400" />
                    </div>
                    <div className="glass p-4 md:p-5 rounded-2xl flex-1 border-cyan-500/30">
                      <h4 className="text-white font-medium text-sm md:text-base">In Transit</h4>
                      <p className="text-slate-400 text-xs md:text-sm mt-1">Approaching Sector 4 crossing</p>
                      <div className="text-[10px] md:text-xs text-cyan-400 mt-2 font-mono">07:15 AM</div>
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>

              {/* Notif 3 */}
              <AnimatePresence>
                {activeStep >= 3 && (
                  <motion.div 
                    initial={{ opacity: 0, x: 50 }}
                    animate={{ opacity: 1, x: 0 }}
                    className="flex gap-4 md:gap-6 items-center"
                  >
                    <div className="w-10 h-10 md:w-12 md:h-12 rounded-full bg-violet-500/20 border border-violet-500 flex items-center justify-center z-10 shrink-0 glow-purple">
                      <School size={20} className="text-violet-400" />
                    </div>
                    <div className="glass p-4 md:p-5 rounded-2xl flex-1 border-violet-500/50 relative overflow-hidden">
                      <div className="absolute inset-0 bg-violet-500/5" />
                      <h4 className="text-white font-medium relative z-10 text-sm md:text-base">Arrived at School</h4>
                      <p className="text-slate-400 text-xs md:text-sm mt-1 relative z-10">Safe arrival. Attendance marked.</p>
                      <div className="text-[10px] md:text-xs text-violet-400 mt-2 font-mono relative z-10">07:24 AM</div>
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
            
            {/* Background decorative elements */}
            <motion.div 
              animate={{ rotate: 360 }}
              transition={{ duration: 40, repeat: Infinity, ease: "linear" }}
              className="absolute -right-10 -bottom-10 md:-right-20 md:-bottom-20 w-40 h-40 md:w-64 md:h-64 border border-cyan-500/10 rounded-full border-dashed hidden sm:block"
            />
          </div>

        </div>
      </div>
    </section>
  );
}
