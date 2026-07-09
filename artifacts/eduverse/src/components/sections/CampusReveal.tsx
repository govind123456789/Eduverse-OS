import { useRef } from 'react';
import { motion, useScroll, useTransform, useInView } from 'framer-motion';

export default function CampusReveal() {
  const containerRef = useRef<HTMLDivElement>(null);
  const isInView = useInView(containerRef, { once: true, margin: "-20%" });
  
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start end", "end start"]
  });

  const b1Y = useTransform(scrollYProgress, [0, 1], [100, -100]);
  const b2Y = useTransform(scrollYProgress, [0, 1], [150, -150]);
  const b3Y = useTransform(scrollYProgress, [0, 1], [50, -50]);

  return (
    <section id="campus" ref={containerRef} className="relative h-[100dvh] md:h-[120dvh] flex items-center justify-center overflow-hidden bg-[#050816]">
      
      {/* Light Rays */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <motion.div 
          initial={{ opacity: 0, scale: 0.5 }}
          animate={isInView ? { opacity: 1, scale: 1 } : {}}
          transition={{ duration: 2, ease: "easeOut" }}
          className="absolute top-[-20%] left-[10%] md:left-[20%] w-[30rem] md:w-[40rem] h-[150%] bg-gradient-to-b from-violet-500/10 to-transparent rotate-[-30deg] blur-2xl md:blur-3xl origin-top"
        />
        <motion.div 
          initial={{ opacity: 0, scale: 0.5 }}
          animate={isInView ? { opacity: 1, scale: 1 } : {}}
          transition={{ duration: 2, delay: 0.5, ease: "easeOut" }}
          className="absolute top-[-20%] right-[10%] md:right-[30%] w-[15rem] md:w-[20rem] h-[150%] bg-gradient-to-b from-cyan-500/10 to-transparent rotate-[20deg] blur-2xl md:blur-3xl origin-top"
        />
      </div>

      {/* Title */}
      <div className="absolute top-24 md:top-32 w-full text-center z-30 px-6">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
        >
          <span className="text-violet-400 font-medium tracking-widest uppercase text-sm mb-4 block">7:30 AM</span>
          <h2 className="text-3xl sm:text-4xl md:text-6xl font-bold">
            Every Child Arrives With <br />
            <span className="gradient-text">Unlimited Potential.</span>
          </h2>
        </motion.div>
      </div>

      {/* CSS Buildings Parallax */}
      <div className="absolute bottom-0 w-full h-[60%] flex items-end justify-center gap-2 sm:gap-4 md:gap-12 px-2 md:px-4 z-20">
        
        {/* Building 1 - Left */}
        <motion.div 
          style={{ y: b1Y }}
          initial={{ height: "0%" }}
          animate={isInView ? { height: "50%" } : {}}
          transition={{ duration: 1.5, ease: [0.16, 1, 0.3, 1] }}
          className="w-20 sm:w-24 md:w-48 relative border-t border-l border-r border-violet-500/20 bg-gradient-to-t from-[#050816] to-[#0f1430] rounded-t-sm"
        >
          {/* Windows */}
          <div className="absolute inset-0 p-2 md:p-4 grid grid-cols-2 gap-1 md:grid-cols-4 md:gap-4 content-start">
            {[...Array(20)].map((_, i) => (
              <div key={i} className="h-3 md:h-8 bg-violet-500/10 rounded-sm overflow-hidden">
                <motion.div 
                  initial={{ opacity: 0 }}
                  animate={isInView ? { opacity: Math.random() > 0.5 ? 1 : 0.2 } : {}}
                  transition={{ delay: 1 + Math.random() * 2 }}
                  className="w-full h-full bg-violet-400/40"
                />
              </div>
            ))}
          </div>
        </motion.div>

        {/* Building 2 - Center (Main) */}
        <motion.div 
          style={{ y: b2Y }}
          initial={{ height: "0%" }}
          animate={isInView ? { height: "80%" } : {}}
          transition={{ duration: 1.8, delay: 0.2, ease: [0.16, 1, 0.3, 1] }}
          className="w-28 sm:w-32 md:w-64 relative border-t border-l border-r border-cyan-500/30 bg-gradient-to-t from-[#050816] to-[#0a1e3f] rounded-t-sm shadow-[0_0_50px_rgba(6,182,212,0.1)]"
        >
          {/* Central Logo area */}
          <div className="absolute top-4 md:top-8 left-1/2 -translate-x-1/2 w-8 h-8 md:w-12 md:h-12 rounded-full border border-cyan-500/50 flex items-center justify-center glow-cyan bg-[#050816]">
            <span className="text-cyan-400 font-bold text-xs md:text-base">E</span>
          </div>
          
          {/* Windows */}
          <div className="absolute inset-0 top-16 md:top-24 p-2 md:p-4 grid grid-cols-3 gap-1 md:grid-cols-5 md:gap-4 content-start">
            {[...Array(30)].map((_, i) => (
              <div key={i} className="h-4 md:h-10 bg-cyan-500/10 rounded-sm overflow-hidden">
                <motion.div 
                  initial={{ opacity: 0 }}
                  animate={isInView ? { opacity: Math.random() > 0.3 ? 1 : 0.2 } : {}}
                  transition={{ delay: 1.2 + Math.random() * 2 }}
                  className="w-full h-full bg-cyan-400/50"
                />
              </div>
            ))}
          </div>
        </motion.div>

        {/* Building 3 - Right */}
        <motion.div 
          style={{ y: b3Y }}
          initial={{ height: "0%" }}
          animate={isInView ? { height: "60%" } : {}}
          transition={{ duration: 1.6, delay: 0.1, ease: [0.16, 1, 0.3, 1] }}
          className="w-20 sm:w-24 md:w-48 relative border-t border-l border-r border-indigo-500/20 bg-gradient-to-t from-[#050816] to-[#121033] rounded-t-sm"
        >
           {/* Windows */}
           <div className="absolute inset-0 p-2 md:p-4 grid grid-cols-2 gap-1 md:grid-cols-4 md:gap-4 content-start">
            {[...Array(24)].map((_, i) => (
              <div key={i} className="h-3 md:h-8 bg-indigo-500/10 rounded-sm overflow-hidden">
                <motion.div 
                  initial={{ opacity: 0 }}
                  animate={isInView ? { opacity: Math.random() > 0.4 ? 1 : 0.2 } : {}}
                  transition={{ delay: 1.1 + Math.random() * 2 }}
                  className="w-full h-full bg-indigo-400/40"
                />
              </div>
            ))}
          </div>
        </motion.div>
        
      </div>
      
      {/* Ground fog / gradient */}
      <div className="absolute bottom-0 w-full h-32 md:h-64 bg-gradient-to-t from-[#050816] to-transparent z-40 pointer-events-none" />
      
    </section>
  );
}
