import { useRef, useEffect, useState } from 'react';
import { motion, useInView } from 'framer-motion';
import { BookOpen, Check, FileText, Sparkles, FileStack, User } from 'lucide-react';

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
    { name: 'AI Lesson Planning', saves: '2 hrs', icon: <BookOpen size={20} className="text-violet-400" /> },
    { name: 'Auto Attendance', saves: '45 min', icon: <Check size={20} className="text-violet-400" /> },
    { name: 'Smart Grading', saves: '3 hrs', icon: <FileText size={20} className="text-violet-400" /> },
    { name: 'Assignment Creator', saves: '1 hr', icon: <Sparkles size={20} className="text-violet-400" /> },
    { name: 'Question Paper AI', saves: '2 hrs', icon: <FileStack size={20} className="text-violet-400" /> }
  ];

  return (
    <section id="teacher" className="py-20 md:py-32 min-h-[100dvh] flex items-center relative z-10" ref={ref}>
      <div className="max-w-7xl mx-auto px-6 md:px-12 w-full grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16 items-center">
        
        {/* Left: Teacher Profile & Timeline */}
        <div>
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6 }}
            className="mb-10 md:mb-12"
          >
            <span className="text-violet-400 font-medium tracking-widest uppercase text-sm mb-4 block">4:00 PM</span>
            <h2 className="text-4xl md:text-5xl font-bold mb-4 md:mb-6">
              Less Administration.<br />
              <span className="gradient-text">More Teaching.</span>
            </h2>
            <p className="text-base md:text-lg text-slate-400 max-w-md">
              EduVerse automates the busywork so teachers can focus on what they do best: inspiring the next generation.
            </p>
          </motion.div>

          <motion.div 
            initial={{ opacity: 0, x: -30 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="glass-strong p-6 md:p-8 rounded-[2rem] border-violet-500/20 relative overflow-hidden"
          >
            <div className="absolute top-0 right-0 w-40 md:w-64 h-40 md:h-64 bg-violet-600/10 blur-[60px] md:blur-[80px]" />
            
            <div className="flex items-center gap-4 mb-6 md:mb-8 relative z-10">
              <div className="w-12 h-12 md:w-16 md:h-16 rounded-full bg-violet-500/20 border border-violet-500 flex items-center justify-center shrink-0">
                <User size={24} className="text-violet-400" />
              </div>
              <div>
                <h3 className="text-lg md:text-xl font-medium text-white">Mrs. Sharma</h3>
                <p className="text-sm md:text-base text-slate-400">Senior Science Teacher</p>
              </div>
            </div>

            <div className="relative z-10">
              <p className="text-xs md:text-sm text-slate-500 uppercase tracking-widest mb-1 md:mb-2">Time Saved This Week</p>
              <div className="text-4xl md:text-7xl font-light font-mono text-white mb-2 tracking-tight">
                {formatTime(timeSaved)}
              </div>
              
              {/* Animated SVG line chart */}
              <div className="h-16 md:h-24 w-full mt-4 md:mt-6 relative">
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
                <div className="absolute top-0 right-0 w-2.5 h-2.5 md:w-3 md:h-3 bg-violet-400 rounded-full glow-purple shadow-lg" />
              </div>
            </div>
          </motion.div>
        </div>

        {/* Right: Tool Cards Stack */}
        <div className="relative flex flex-col justify-center py-6 md:py-0">
          <div className="absolute left-4 md:left-6 top-4 bottom-4 w-0.5 bg-white/10" />
          
          <div className="space-y-3 md:space-y-4 relative z-10">
            {tools.map((tool, i) => (
              <motion.div
                key={tool.name}
                initial={{ opacity: 0, x: 50 }}
                animate={isInView ? { opacity: 1, x: 0 } : {}}
                transition={{ duration: 0.5, delay: 0.5 + i * 0.15 }}
                className="flex items-center gap-4 md:gap-6"
              >
                <div className="w-10 h-10 md:w-12 md:h-12 rounded-full bg-[#050816] border-2 border-violet-500 flex items-center justify-center shrink-0 text-base md:text-xl shadow-[0_0_15px_rgba(139,92,246,0.3)]">
                  {tool.icon}
                </div>
                <div className="glass p-4 md:p-5 rounded-xl md:rounded-2xl border-white/5 flex-1 flex flex-col sm:flex-row justify-between sm:items-center gap-2 sm:gap-0 hover:bg-white/5 transition-colors">
                  <span className="font-medium text-white text-sm md:text-base">{tool.name}</span>
                  <span className="text-xs md:text-sm font-mono text-violet-400 bg-violet-500/10 px-2 py-1 md:px-3 rounded-full w-fit">Saves {tool.saves}</span>
                </div>
              </motion.div>
            ))}
          </div>
        </div>

      </div>
    </section>
  );
}
