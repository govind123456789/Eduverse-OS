import { useRef, useEffect, useState } from 'react';
import { motion, useInView } from 'framer-motion';

export default function TeacherStory() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-20%" });
  const [timeSaved, setTimeSaved] = useState(0); // in minutes
  const totalMinutes = 525; // 8 hrs 45 min

  useEffect(() => {
    if (!isInView) return;
    
    const duration = 2000;
    const startTime = performance.now();
    let rafId: number;
    
    const animateTime = (currentTime: number) => {
      const elapsed = currentTime - startTime;
      const progress = Math.min(elapsed / duration, 1);
      
      // Easing out
      const easeOutQuart = 1 - Math.pow(1 - progress, 4);
      setTimeSaved(Math.floor(easeOutQuart * totalMinutes));
      
      if (progress < 1) {
        rafId = requestAnimationFrame(animateTime);
      }
    };
    
    rafId = requestAnimationFrame(animateTime);
    return () => cancelAnimationFrame(rafId);
  }, [isInView]);

  const formatTime = (mins: number) => {
    const h = Math.floor(mins / 60);
    const m = mins % 60;
    return `${h}h ${m}m`;
  };

  const tools = [
    { name: 'AI Lesson Planning', saves: '2 hrs', icon: '📚' },
    { name: 'Auto Attendance', saves: '45 min', icon: '✓' },
    { name: 'Smart Grading', saves: '3 hrs', icon: '📝' },
    { name: 'Assignment Creator', saves: '1 hr', icon: '✨' },
    { name: 'Question Paper AI', saves: '2 hrs', icon: '📄' }
  ];

  return (
    <section id="teacher" className="py-32 min-h-[100dvh] flex items-center relative z-10" ref={ref}>
      <div className="max-w-7xl mx-auto px-6 md:px-12 w-full grid grid-cols-1 md:grid-cols-2 gap-16 items-center">
        
        {/* Left: Teacher Profile & Timeline */}
        <div>
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6 }}
            className="mb-12"
          >
            <span className="text-violet-400 font-medium tracking-widest uppercase text-sm mb-4 block">4:00 PM</span>
            <h2 className="text-4xl md:text-5xl font-bold mb-6">
              Less Administration.<br />
              <span className="gradient-text">More Teaching.</span>
            </h2>
            <p className="text-lg text-slate-400 max-w-md">
              EduVerse automates the busywork so teachers can focus on what they do best: inspiring the next generation.
            </p>
          </motion.div>

          <motion.div 
            initial={{ opacity: 0, x: -30 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="glass-strong p-8 rounded-[2rem] border-violet-500/20 relative overflow-hidden"
          >
            <div className="absolute top-0 right-0 w-64 h-64 bg-violet-600/10 blur-[80px]" />
            
            <div className="flex items-center gap-4 mb-8 relative z-10">
              <div className="w-16 h-16 rounded-full bg-violet-500/20 border border-violet-500 flex items-center justify-center text-2xl">
                👩‍🏫
              </div>
              <div>
                <h3 className="text-xl font-medium text-white">Mrs. Sharma</h3>
                <p className="text-slate-400">Senior Science Teacher</p>
              </div>
            </div>

            <div className="relative z-10">
              <p className="text-sm text-slate-500 uppercase tracking-widest mb-2">Time Saved This Week</p>
              <div className="text-5xl md:text-7xl font-light font-mono text-white mb-2 tracking-tight">
                {formatTime(timeSaved)}
              </div>
              
              {/* Animated SVG line chart */}
              <div className="h-24 w-full mt-6 relative">
                <svg className="w-full h-full overflow-visible" preserveAspectRatio="none">
                  <motion.path 
                    d="M 0 80 Q 50 80, 100 60 T 200 40 T 300 20 T 400 0" 
                    fill="none" 
                    stroke="url(#gradient)" 
                    strokeWidth="4"
                    initial={{ pathLength: 0 }}
                    animate={isInView ? { pathLength: 1 } : {}}
                    transition={{ duration: 2, ease: "easeInOut" }}
                  />
                  <defs>
                    <linearGradient id="gradient" x1="0%" y1="0%" x2="100%" y2="0%">
                      <stop offset="0%" stopColor="#8B5CF6" stopOpacity="0.2" />
                      <stop offset="100%" stopColor="#8B5CF6" stopOpacity="1" />
                    </linearGradient>
                  </defs>
                </svg>
                <div className="absolute top-0 right-0 w-3 h-3 bg-violet-400 rounded-full glow-purple shadow-lg" />
              </div>
            </div>
          </motion.div>
        </div>

        {/* Right: Tool Cards Stack */}
        <div className="relative h-[600px] flex flex-col justify-center">
          <div className="absolute left-6 top-10 bottom-10 w-0.5 bg-white/10" />
          
          <div className="space-y-4">
            {tools.map((tool, i) => (
              <motion.div
                key={tool.name}
                initial={{ opacity: 0, x: 50 }}
                animate={isInView ? { opacity: 1, x: 0 } : {}}
                transition={{ duration: 0.5, delay: 0.5 + i * 0.15 }}
                className="flex items-center gap-6 relative z-10"
              >
                <div className="w-12 h-12 rounded-full bg-[#050816] border-2 border-violet-500 flex items-center justify-center shrink-0 z-10 text-xl shadow-[0_0_15px_rgba(139,92,246,0.3)]">
                  {tool.icon}
                </div>
                <div className="glass p-5 rounded-2xl border-white/5 flex-1 flex justify-between items-center hover:bg-white/5 transition-colors">
                  <span className="font-medium text-white">{tool.name}</span>
                  <span className="text-sm font-mono text-violet-400 bg-violet-500/10 px-3 py-1 rounded-full">Saves {tool.saves}</span>
                </div>
              </motion.div>
            ))}
          </div>
        </div>

      </div>
    </section>
  );
}
