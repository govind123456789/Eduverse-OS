import { useRef, useState, useEffect } from 'react';
import { motion, useInView, AnimatePresence } from 'framer-motion';
import { BrainCircuit, Brain, Lightbulb, LineChart, Headphones, FileText } from 'lucide-react';

export default function PersonalAI() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-20%" });
  const [phase, setPhase] = useState<'struggling' | 'analyzing' | 'adapted'>('struggling');
  const [displayedText, setDisplayedText] = useState('');
  const fullText = "Aarav seems to be struggling with quadratic equations. Adjusting learning path to include visual proofs, interactive graphs, and intermediate practice sets.";

  useEffect(() => {
    if (!isInView) return;

    const runSequence = async () => {
      await new Promise(r => setTimeout(r, 1000));
      setPhase('analyzing');
      
      // Typewriter effect
      for (let i = 0; i <= fullText.length; i++) {
        setDisplayedText(fullText.substring(0, i));
        await new Promise(r => setTimeout(r, 30));
      }

      await new Promise(r => setTimeout(r, 1000));
      setPhase('adapted');
    };

    runSequence();
  }, [isInView]);

  return (
    <section id="ai" className="py-20 md:py-32 min-h-[100dvh] flex items-center relative z-10" ref={ref}>
      <div className="absolute right-0 top-1/2 -translate-y-1/2 w-[300px] h-[300px] md:w-[600px] md:h-[600px] bg-violet-600/10 blur-[80px] md:blur-[120px] rounded-full pointer-events-none" />
      
      <div className="max-w-7xl mx-auto px-6 md:px-12 w-full">
        
        <div className="text-center mb-12 md:mb-16">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6 }}
          >
            <span className="text-violet-400 font-medium tracking-widest uppercase text-sm mb-4 block">10:30 AM</span>
            <h2 className="text-4xl md:text-6xl font-bold">
              Every Child Learns <br className="hidden sm:block" />
              <span className="gradient-text">Differently.</span>
            </h2>
          </motion.div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-12 gap-8 md:gap-12 items-center">
          
          {/* Left: AI Process */}
          <motion.div 
            initial={{ opacity: 0, scale: 0.95 }}
            animate={isInView ? { opacity: 1, scale: 1 } : {}}
            transition={{ duration: 0.8 }}
            className="md:col-span-7 relative glass p-6 md:p-8 rounded-[2rem] border-violet-500/20 order-2 md:order-1"
          >
            <div className="flex flex-col items-center">
              
              {/* Student Avatar Area */}
              <div className="relative mb-8 md:mb-12">
                <AnimatePresence mode="wait">
                  <motion.div 
                    key={phase}
                    initial={{ scale: 0.8, opacity: 0 }}
                    animate={{ scale: 1, opacity: 1 }}
                    exit={{ scale: 0.8, opacity: 0 }}
                    className={`w-20 h-20 md:w-24 md:h-24 rounded-full flex items-center justify-center shadow-2xl relative z-10 border-4 ${
                      phase === 'struggling' ? 'bg-red-500/20 border-red-500' :
                      phase === 'analyzing' ? 'bg-violet-500/20 border-violet-500' :
                      'bg-emerald-500/20 border-emerald-500'
                    }`}
                  >
                    {phase === 'struggling' ? <BrainCircuit size={40} className="text-red-400" /> : phase === 'analyzing' ? <Brain size={40} className="text-violet-400" /> : <Lightbulb size={40} className="text-emerald-400" />}
                  </motion.div>
                </AnimatePresence>

                {/* AI Scanning Rings */}
                {phase === 'analyzing' && (
                  <div className="absolute inset-0 flex items-center justify-center">
                    <motion.div animate={{ scale: [1, 2.5], opacity: [0.8, 0] }} transition={{ duration: 1.5, repeat: Infinity }} className="absolute w-20 h-20 md:w-24 md:h-24 rounded-full border border-violet-400" />
                    <motion.div animate={{ scale: [1, 2.5], opacity: [0.8, 0] }} transition={{ duration: 1.5, delay: 0.5, repeat: Infinity }} className="absolute w-20 h-20 md:w-24 md:h-24 rounded-full border border-violet-400" />
                  </div>
                )}
              </div>

              {/* Chat Stream */}
              <div className="w-full bg-[#050816] rounded-2xl p-5 md:p-6 border border-white/5 min-h-[140px] relative overflow-hidden">
                <div className="flex items-center gap-3 mb-3 md:mb-4">
                  <div className="w-6 h-6 rounded-full bg-violet-500/30 flex items-center justify-center text-[10px] md:text-xs text-violet-400 shrink-0">AI</div>
                  <div className="text-xs md:text-sm font-medium text-slate-300">EduVerse Engine</div>
                  {phase === 'analyzing' && (
                    <motion.div animate={{ opacity: [0.3, 1, 0.3] }} transition={{ duration: 1.5, repeat: Infinity }} className="w-1.5 h-1.5 md:w-2 md:h-2 rounded-full bg-violet-400 ml-auto" />
                  )}
                </div>
                
                <p className="text-slate-300 text-sm md:text-lg leading-relaxed font-serif">
                  {displayedText}
                  {phase === 'analyzing' && <span className="inline-block w-1 md:w-1.5 h-4 md:h-5 ml-1 bg-violet-400 animate-pulse align-middle" />}
                </p>
              </div>

            </div>
          </motion.div>

          {/* Right: Outcomes */}
          <motion.div 
            initial={{ opacity: 0, x: 30 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.4 }}
            className="md:col-span-5 flex flex-col gap-4 md:gap-6 order-1 md:order-2"
          >
            {/* Difficulty Meter */}
            <div className="glass p-5 md:p-6 rounded-2xl border-white/5">
              <h4 className="text-xs md:text-sm text-slate-400 uppercase tracking-wider mb-3 md:mb-4">Difficulty Level</h4>
              <div className="h-2.5 md:h-3 w-full bg-white/5 rounded-full overflow-hidden flex relative">
                <motion.div 
                  initial={{ width: '80%', backgroundColor: '#ef4444' }}
                  animate={
                    phase === 'struggling' ? { width: '80%', backgroundColor: '#ef4444' } :
                    phase === 'analyzing' ? { width: '60%', backgroundColor: '#8b5cf6' } :
                    { width: '40%', backgroundColor: '#10b981' }
                  }
                  transition={{ duration: 1 }}
                  className="h-full"
                />
              </div>
              <div className="flex justify-between text-[10px] md:text-xs text-slate-500 mt-2 font-mono">
                <span>Adapted</span>
                <span>Standard</span>
                <span>Hard</span>
              </div>
            </div>

            {/* Feature Cards */}
            <div className="grid grid-cols-1 gap-3 md:gap-4">
              {[
                { title: 'Visual Learning', desc: 'Auto-generates 3D graphs', icon: <LineChart size={24} className="text-emerald-400"/> },
                { title: 'Voice Explanation', desc: 'Audio walkthroughs enabled', icon: <Headphones size={24} className="text-emerald-400"/> },
                { title: 'Practice Sets', desc: 'Dynamic difficulty adjustment', icon: <FileText size={24} className="text-emerald-400"/> }
              ].map((feature, i) => (
                <motion.div
                  key={i}
                  initial={{ opacity: 0, y: 20 }}
                  animate={phase === 'adapted' ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
                  transition={{ duration: 0.4, delay: i * 0.1 }}
                  className="glass p-4 md:p-5 rounded-2xl border-emerald-500/20 bg-emerald-500/5 flex items-center gap-3 md:gap-4"
                >
                  <div className="w-10 h-10 rounded-full bg-emerald-500/20 flex items-center justify-center shrink-0 text-emerald-400">{feature.icon}</div>
                  <div>
                    <h5 className="text-sm md:text-base text-white font-medium">{feature.title}</h5>
                    <p className="text-xs md:text-sm text-slate-400">{feature.desc}</p>
                  </div>
                </motion.div>
              ))}
            </div>

          </motion.div>

        </div>
      </div>
    </section>
  );
}
