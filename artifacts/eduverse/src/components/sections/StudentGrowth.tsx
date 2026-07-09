import { useRef } from 'react';
import { motion, useScroll, useTransform, useInView } from 'framer-motion';
import { Star } from 'lucide-react';

const grades = [
  { grade: 'Grade 1', desc: 'Foundations', items: ['First Spelling Bee', 'Reading badge'], y: '10%' },
  { grade: 'Grade 5', desc: 'Discovery', items: ['Science Fair Winner', 'Math Olympiad'], y: '30%' },
  { grade: 'Grade 8', desc: 'Exploration', items: ['Debate Team Lead', 'Coding Camp'], y: '50%' },
  { grade: 'Grade 10', desc: 'Focus', items: ['State Scholar', 'Robotics Gold'], y: '70%' },
  { grade: 'Grade 12', desc: 'Future', items: ['University Admitted', 'Valedictorian'], y: '90%' },
];

export default function StudentGrowth() {
  const containerRef = useRef<HTMLDivElement>(null);
  const isInView = useInView(containerRef, { once: true, margin: "-20%" });
  
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start center", "end center"]
  });

  const pathLength = useTransform(scrollYProgress, [0, 1], [0, 1]);

  return (
    <section id="growth" ref={containerRef} className="py-20 md:py-32 min-h-[150dvh] relative z-10">
      <div className="max-w-4xl mx-auto px-6 w-full h-full relative">
        
        <div className="text-center mb-16 md:mb-24 sticky top-24 md:top-32 z-20">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6 }}
          >
            <span className="text-amber-400 font-medium tracking-widest uppercase text-sm mb-4 block">5:30 PM</span>
            <h2 className="text-4xl md:text-6xl font-bold bg-[#050816]/90 backdrop-blur-md py-2 rounded-2xl md:rounded-none inline-block px-4 md:px-0">
              Every Achievement <span className="gradient-text-warm">Matters.</span>
            </h2>
          </motion.div>
        </div>

        {/* Timeline container */}
        <div className="relative h-[120dvh] md:h-[100dvh] w-full mt-8 md:mt-12">
          
          {/* SVG Line */}
          <div className="absolute left-4 md:left-1/2 top-0 bottom-0 w-8 -translate-x-1/2 pointer-events-none">
            <svg className="w-full h-full" preserveAspectRatio="none">
              <line x1="16" y1="0" x2="16" y2="100%" stroke="rgba(255,255,255,0.1)" strokeWidth="2" strokeDasharray="8 8" />
              <motion.line 
                x1="16" y1="0" x2="16" y2="100%" 
                stroke="#F59E0B" 
                strokeWidth="4" 
                style={{ pathLength }}
                className="drop-shadow-[0_0_10px_rgba(245,158,11,0.8)]"
              />
            </svg>
          </div>

          {/* Grade Nodes */}
          {grades.map((item, i) => {
            const isLeft = i % 2 === 0;
            return (
              <div 
                key={item.grade} 
                className="absolute w-full flex items-center"
                style={{ top: item.y }}
              >
                <div className={`w-full flex ${isLeft ? 'justify-start md:pr-[50%]' : 'justify-end md:pl-[50%] pl-12 md:pl-0'}`}>
                  
                  {/* Central Node dot */}
                  <div className="absolute left-4 md:left-1/2 w-5 h-5 md:w-6 md:h-6 rounded-full bg-[#050816] border-4 border-amber-500 -translate-x-1/2 z-10 flex items-center justify-center glow-cyan shadow-[0_0_20px_rgba(245,158,11,0.5)]">
                    <div className="w-1.5 h-1.5 bg-white rounded-full" />
                  </div>

                  <motion.div 
                    initial={{ opacity: 0, x: isLeft ? 30 : -30 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true, margin: "-20%" }}
                    className={`glass p-4 md:p-6 rounded-xl md:rounded-2xl border-amber-500/20 w-[calc(100%-3rem)] md:w-[80%] ml-10 md:ml-0 ${isLeft ? 'md:mr-12' : 'md:ml-12'}`}
                  >
                    <h3 className="text-xl md:text-2xl font-bold text-white mb-1">{item.grade}</h3>
                    <p className="text-amber-400 text-xs md:text-sm uppercase tracking-wider mb-3 md:mb-4">{item.desc}</p>
                    
                    <div className="space-y-1.5 md:space-y-2">
                      {item.items.map(achievement => (
                        <div key={achievement} className="flex items-start gap-2 text-slate-300 text-xs md:text-sm">
                          <Star size={14} className="text-amber-500 mt-0.5 shrink-0" /> {achievement}
                        </div>
                      ))}
                    </div>
                  </motion.div>
                </div>
              </div>
            );
          })}
        </div>

        {/* Portfolio Build visual at bottom */}
        <motion.div 
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mt-20 md:mt-32 glass-strong p-6 md:p-8 rounded-[1.5rem] md:rounded-[2rem] border-white/10 flex flex-col md:flex-row items-center justify-between gap-6 md:gap-8 text-center md:text-left"
        >
          <div>
            <h4 className="text-lg md:text-xl font-medium text-white mb-2">Automated Digital Portfolio</h4>
            <p className="text-slate-400 text-xs md:text-sm max-w-sm">12 years of growth, formatted instantly for university applications.</p>
          </div>
          <div className="flex gap-4 md:gap-6">
            <div className="text-center">
              <div className="text-2xl md:text-3xl font-bold text-white">47</div>
              <div className="text-[10px] md:text-xs text-slate-500">Projects</div>
            </div>
            <div className="text-center">
              <div className="text-2xl md:text-3xl font-bold text-white">12</div>
              <div className="text-[10px] md:text-xs text-slate-500">Awards</div>
            </div>
            <div className="text-center">
              <div className="text-2xl md:text-3xl font-bold text-amber-400">1</div>
              <div className="text-[10px] md:text-xs text-amber-500/50">Future</div>
            </div>
          </div>
        </motion.div>

      </div>
    </section>
  );
}
