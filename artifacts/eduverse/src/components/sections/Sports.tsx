import { useRef, useState } from 'react';
import { motion, useInView } from 'framer-motion';
import { Trophy, Flame } from 'lucide-react';

const sports = ['Football', 'Basketball', 'Swimming', 'Athletics', 'Yoga'];

export default function Sports() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-20%" });
  const [activeSport, setActiveSport] = useState(sports[0]);

  const radius = 130;
  const circumference = 2 * Math.PI * radius;

  return (
    <section id="sports" className="py-20 md:py-32 min-h-[100dvh] flex items-center relative z-10" ref={ref}>
      <div className="max-w-7xl mx-auto px-6 md:px-12 w-full">
        
        <div className="text-center mb-12 md:mb-16">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6 }}
          >
            <span className="text-rose-400 font-medium tracking-widest uppercase text-sm mb-4 block">2:00 PM</span>
            <h2 className="text-4xl md:text-6xl font-bold">
              Champions in the <span className="gradient-text-warm">Making.</span>
            </h2>
          </motion.div>
        </div>

        <div className="flex flex-wrap justify-center gap-3 md:gap-4 mb-12 md:mb-16">
          {sports.map((sport, i) => (
            <motion.button
              key={sport}
              onClick={() => setActiveSport(sport)}
              initial={{ opacity: 0, y: 20 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ delay: i * 0.1 }}
              className={`px-4 py-1.5 md:px-6 md:py-2 rounded-full border transition-all text-sm md:text-base ${
                activeSport === sport ? 'bg-rose-500/20 border-rose-500 text-white' : 'glass border-white/10 text-slate-400 hover:text-white hover:border-white/30'
              }`}
            >
              {sport}
            </motion.button>
          ))}
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
          
          {/* Left: Activity Rings */}
          <div className="flex justify-center relative w-full">
            <div className="relative w-full max-w-[300px] aspect-square flex items-center justify-center">
              
              {/* Outer Ring (Steps) */}
              <svg className="absolute w-full h-full -rotate-90" viewBox="0 0 300 300">
                <circle cx="150" cy="150" r="130" stroke="rgba(244,63,94,0.2)" strokeWidth="20" fill="none" />
                <motion.circle 
                  cx="150" cy="150" r="130" 
                  stroke="#f43f5e" strokeWidth="20" fill="none" strokeLinecap="round"
                  strokeDasharray={2 * Math.PI * 130}
                  initial={{ strokeDashoffset: 2 * Math.PI * 130 }}
                  animate={isInView ? { strokeDashoffset: (2 * Math.PI * 130) * 0.2 } : {}}
                  transition={{ duration: 2, ease: "easeOut", delay: 0.5 }}
                />
              </svg>

              {/* Middle Ring (Calories) */}
              <svg className="absolute w-[80%] h-[80%] -rotate-90" viewBox="0 0 240 240">
                <circle cx="120" cy="120" r="100" stroke="rgba(16,185,129,0.2)" strokeWidth="20" fill="none" />
                <motion.circle 
                  cx="120" cy="120" r="100" 
                  stroke="#10b981" strokeWidth="20" fill="none" strokeLinecap="round"
                  strokeDasharray={2 * Math.PI * 100}
                  initial={{ strokeDashoffset: 2 * Math.PI * 100 }}
                  animate={isInView ? { strokeDashoffset: (2 * Math.PI * 100) * 0.4 } : {}}
                  transition={{ duration: 2, ease: "easeOut", delay: 0.7 }}
                />
              </svg>

              {/* Inner Ring (Distance) */}
              <svg className="absolute w-[60%] h-[60%] -rotate-90" viewBox="0 0 180 180">
                <circle cx="90" cy="90" r="70" stroke="rgba(6,182,212,0.2)" strokeWidth="20" fill="none" />
                <motion.circle 
                  cx="90" cy="90" r="70" 
                  stroke="#06b6d4" strokeWidth="20" fill="none" strokeLinecap="round"
                  strokeDasharray={2 * Math.PI * 70}
                  initial={{ strokeDashoffset: 2 * Math.PI * 70 }}
                  animate={isInView ? { strokeDashoffset: (2 * Math.PI * 70) * 0.1 } : {}}
                  transition={{ duration: 2, ease: "easeOut", delay: 0.9 }}
                />
              </svg>

              <div className="absolute text-center">
                <div className="text-2xl md:text-3xl font-bold">12k</div>
                <div className="text-[10px] md:text-xs text-slate-400 uppercase tracking-widest">Steps</div>
              </div>
            </div>

            {/* Badges bouncing in */}
            <motion.div 
              initial={{ scale: 0 }} animate={isInView ? { scale: 1 } : {}} transition={{ type: "spring", delay: 1.5 }}
              className="absolute top-0 right-4 md:right-0 w-12 h-12 md:w-16 md:h-16 rounded-full bg-amber-500/20 border-2 border-amber-500 flex items-center justify-center shadow-[0_0_30px_rgba(245,158,11,0.4)]"
            >
              <Trophy size={24} className="text-amber-400" />
            </motion.div>
            <motion.div 
              initial={{ scale: 0 }} animate={isInView ? { scale: 1 } : {}} transition={{ type: "spring", delay: 1.7 }}
              className="absolute bottom-4 left-4 md:bottom-10 md:left-0 w-10 h-10 md:w-12 md:h-12 rounded-full bg-rose-500/20 border-2 border-rose-500 flex items-center justify-center shadow-[0_0_20px_rgba(244,63,94,0.4)]"
            >
              <Flame size={20} className="text-rose-400" />
            </motion.div>
          </div>

          {/* Right: Leaderboard */}
          <motion.div 
            initial={{ opacity: 0, x: 30 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.8 }}
            className="glass-strong p-6 md:p-8 rounded-[2rem] border-white/5"
          >
            {/* Leaderboard icon */}
            <h3 className="text-lg md:text-xl font-medium mb-4 md:mb-6 flex items-center gap-2">
              <Trophy size={20} className="text-amber-500" /> Weekly Leaderboard
            </h3>
            
            <div className="space-y-5 md:space-y-6">
              {[
                { name: 'Aarav Kumar', points: 2450, color: 'rose' },
                { name: 'Meera Patel', points: 2120, color: 'emerald' },
                { name: 'Rohan Singh', points: 1980, color: 'cyan' },
              ].map((student, i) => (
                <div key={student.name} className="relative">
                  <div className="flex justify-between text-xs md:text-sm mb-2">
                    <span className="font-medium text-white flex items-center gap-2">
                      <span className="text-slate-500 w-4">{i+1}.</span> {student.name}
                    </span>
                    <span className="text-slate-400">{student.points} pts</span>
                  </div>
                  <div className="h-1.5 md:h-2 w-full bg-white/5 rounded-full overflow-hidden">
                    <motion.div 
                      initial={{ width: 0 }}
                      animate={isInView ? { width: `${(student.points / 2500) * 100}%` } : {}}
                      transition={{ duration: 1.5, delay: 1 + i * 0.2 }}
                      className={`h-full rounded-full bg-${student.color}-500 shadow-[0_0_10px_rgba(255,255,255,0.2)]`}
                    />
                  </div>
                </div>
              ))}
            </div>
          </motion.div>

        </div>
      </div>
    </section>
  );
}
