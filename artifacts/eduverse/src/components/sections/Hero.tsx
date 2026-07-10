import { useRef } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import { useLocation } from 'wouter';
import ParticleCanvas from '../ParticleCanvas';

export default function Hero() {
  const containerRef = useRef<HTMLDivElement>(null);
  const [, setLocation] = useLocation();
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end start"]
  });

  const y = useTransform(scrollYProgress, [0, 1], [0, 200]);
  const opacity = useTransform(scrollYProgress, [0, 0.8], [1, 0]);

  return (
    <section 
      id="hero" 
      ref={containerRef}
      className="relative w-full h-[100dvh] min-h-[600px] flex items-center justify-center overflow-hidden pt-20"
    >
      <ParticleCanvas count={1200} color="#8B5CF6" color2="#06B6D4" speed={0.4} size={2} />
      
      {/* Sunrise Radial Glow */}
      <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-full h-[80%] max-w-4xl bg-[radial-gradient(ellipse_at_bottom,_var(--tw-gradient-stops))] from-orange-500/20 via-violet-900/20 to-transparent blur-[100px] pointer-events-none" />
      
      {/* Animated Clouds */}
      <div className="absolute top-1/4 left-[10%] w-96 h-32 bg-violet-900/10 rounded-full blur-[60px] animate-float hidden md:block" />
      <div className="absolute top-1/3 right-[15%] w-[30rem] h-40 bg-cyan-900/10 rounded-full blur-[80px] animate-float-slow hidden md:block" />
      
      {/* Birds */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden">
        {[...Array(5)].map((_, i) => (
          <motion.div
            key={i}
            initial={{ x: -50, y: 100 + i * 40, opacity: 0 }}
            animate={{ 
              x: '110vw', 
              y: [100 + i * 40, 50 + i * 40, 120 + i * 40],
              opacity: [0, 1, 1, 0]
            }}
            transition={{ 
              duration: 15 + Math.random() * 10, 
              repeat: Infinity, 
              delay: i * 2,
              ease: "linear"
            }}
            className="absolute text-white/30 text-2xl font-serif"
          >
            ~
          </motion.div>
        ))}
      </div>

      <motion.div 
        style={{ y, opacity }}
        className="relative z-10 max-w-5xl mx-auto px-6 text-center flex flex-col items-center"
      >
        <div className="flex items-center gap-4 mb-6 md:mb-8 anim-fade-up">
          <div className="w-8 md:w-12 h-[1px] bg-gradient-to-r from-transparent to-violet-500" />
          <span className="text-violet-400 font-medium tracking-widest uppercase text-xs md:text-sm">Morning · 6:00 AM</span>
          <div className="w-8 md:w-12 h-[1px] bg-gradient-to-l from-transparent to-violet-500" />
        </div>
        
        <h1 className="text-4xl sm:text-5xl md:text-7xl lg:text-8xl font-bold tracking-tight leading-[1.1] mb-6 md:mb-8 anim-fade-up-d1">
          Every Great Future Begins With <br className="hidden md:block" />
          <span className="gradient-text text-glow">One School Day.</span>
        </h1>
        
        <p className="text-base sm:text-lg md:text-xl text-slate-400 max-w-2xl mb-10 md:mb-12 anim-fade-up-d2 leading-relaxed px-4">
          The first operating system built entirely around the student journey. 
          Connecting parents, empowering teachers, and giving every child the perfect environment to grow.
        </p>
        
        <div className="flex flex-col sm:flex-row gap-4 sm:gap-6 items-center anim-fade-up-d3 w-full sm:w-auto px-4">
          <motion.button 
            onClick={() => document.getElementById('bedroom')?.scrollIntoView({ behavior: 'smooth' })}
            whileHover={{ scale: 1.04, y: -2 }}
            whileTap={{ scale: 0.97 }}
            className="px-8 py-3.5 md:py-4 rounded-full bg-violet-600 text-white font-medium text-base md:text-lg glow-purple w-full sm:w-auto cursor-pointer"
          >
            Start the Journey
          </motion.button>
          
          <motion.button 
            onClick={() => setLocation('/demo')}
            whileHover={{ scale: 1.04, y: -2 }}
            whileTap={{ scale: 0.97 }}
            className="px-8 py-3.5 md:py-4 rounded-full glass border-white/20 text-white font-medium text-base md:text-lg w-full sm:w-auto hover:bg-white/5 transition-colors cursor-pointer"
          >
            Book a Demo
          </motion.button>
        </div>
      </motion.div>
      
      {/* Scroll indicator */}
      <motion.div 
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 2, duration: 1 }}
        className="absolute bottom-6 md:bottom-10 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2"
      >
        <div className="w-[26px] h-[44px] md:w-[30px] md:h-[50px] rounded-full border-2 border-white/20 flex justify-center p-2 glass">
          <motion.div 
            animate={{ y: [0, 15, 0], opacity: [0.5, 1, 0.5] }}
            transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
            className="w-1.5 h-1.5 bg-violet-400 rounded-full glow-purple"
          />
        </div>
      </motion.div>
    </section>
  );
}
