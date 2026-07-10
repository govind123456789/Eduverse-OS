import { useRef } from 'react';
import { motion, useInView } from 'framer-motion';
import { useLocation } from 'wouter';
import ParticleCanvas from '../ParticleCanvas';
import cosmosImg from '../../assets/cosmos.jpg';

const nodes = [
  { id: 'ai', label: 'AI Engine', x: '50%', y: '20%', color: '#8B5CF6' },
  { id: 'teacher', label: 'Teachers', x: '20%', y: '40%', color: '#10B981' },
  { id: 'parent', label: 'Parents', x: '80%', y: '40%', color: '#06B6D4' },
  { id: 'student', label: 'Students', x: '20%', y: '70%', color: '#F59E0B' },
  { id: 'principal', label: 'Principal', x: '80%', y: '70%', color: '#EC4899' },
  { id: 'transport', label: 'Transport', x: '50%', y: '90%', color: '#3B82F6' },
];

const connections = [
  { from: 'ai', to: 'teacher' }, { from: 'ai', to: 'parent' }, { from: 'ai', to: 'student' },
  { from: 'teacher', to: 'student' }, { from: 'parent', to: 'student' },
  { from: 'principal', to: 'ai' }, { from: 'principal', to: 'teacher' },
  { from: 'transport', to: 'parent' }, { from: 'transport', to: 'principal' }
];

export default function Ecosystem() {
  const ref = useRef(null);
  const [, setLocation] = useLocation();
  const isInView = useInView(ref, { once: true, margin: "-10%" });

  return (
    <section id="ecosystem" className="py-20 md:py-32 min-h-[100dvh] flex flex-col items-center justify-center relative overflow-hidden" ref={ref}>
      
      {/* Dynamic Background Image */}
      <div 
        className="absolute inset-0 bg-cover bg-center opacity-30 pointer-events-none mix-blend-screen"
        style={{ backgroundImage: `url(${cosmosImg})` }}
      />
      <div className="absolute inset-0 bg-[#050816]/60 pointer-events-none" />
      
      <ParticleCanvas count={1500} color="#8B5CF6" color2="#06B6D4" speed={0.5} size={2} className="opacity-60" />

      {/* Constellation Network */}
      <motion.div 
        initial={{ scale: 1.2, opacity: 0 }}
        animate={isInView ? { scale: 1, opacity: 1 } : {}}
        transition={{ duration: 2, ease: "easeOut" }}
        className="absolute inset-0 max-w-4xl mx-auto h-[60vh] top-[10vh] pointer-events-none"
      >
        {/* Render lines (approximated for visual effect using SVG) */}
        <svg className="w-full h-full absolute inset-0 overflow-visible">
           {connections.map((c, i) => {
             const fromNode = nodes.find(n => n.id === c.from)!;
             const toNode = nodes.find(n => n.id === c.to)!;
             return (
               <motion.line 
                 key={i}
                 x1={fromNode.x} y1={fromNode.y} x2={toNode.x} y2={toNode.y}
                 stroke="rgba(255,255,255,0.15)" strokeWidth="1"
                 initial={{ pathLength: 0 }}
                 animate={isInView ? { pathLength: 1 } : {}}
                 transition={{ duration: 1.5, delay: 1 + i * 0.2 }}
               />
             )
           })}
        </svg>

        {/* Render Nodes */}
        {nodes.map((node, i) => (
          <motion.div
            key={node.id}
            initial={{ opacity: 0, scale: 0 }}
            animate={isInView ? { opacity: 1, scale: 1 } : {}}
            transition={{ type: "spring", delay: 1.5 + i * 0.1 }}
            className="absolute -translate-x-1/2 -translate-y-1/2 flex flex-col items-center gap-1.5 md:gap-2"
            style={{ left: node.x, top: node.y }}
          >
              <div 
                className="w-3 h-3 md:w-4 md:h-4 rounded-full"
                style={{ backgroundColor: node.color, boxShadow: `0 0 20px ${node.color}` }}
              />
            <span className="text-[10px] md:text-xs font-medium text-white/80 tracking-widest uppercase bg-black/50 px-2 py-0.5 md:py-1 rounded backdrop-blur-sm">
              {node.label}
            </span>
          </motion.div>
        ))}
      </motion.div>

      {/* Foreground Content */}
      <div className="relative z-20 text-center px-4 md:px-6 mt-[40vh] md:mt-[50vh] w-full">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 1, delay: 2.5 }}
        >
          <h2 className="text-4xl sm:text-5xl md:text-8xl font-bold tracking-[0.1em] md:tracking-[0.1em] mb-4 gradient-text text-glow break-words">
            EDUVERSE
          </h2>
          <p className="text-lg md:text-2xl text-slate-300 font-light mb-8 md:mb-12 tracking-wide max-w-2xl mx-auto">
            The Operating System for Modern Education.
          </p>

          <div className="flex flex-col sm:flex-row gap-4 sm:gap-6 justify-center items-center w-full sm:w-auto max-w-sm sm:max-w-none mx-auto">
            <motion.button 
              onClick={() => setLocation('/demo')}
              whileHover={{ scale: 1.04, y: -2 }}
              whileTap={{ scale: 0.97 }}
              className="px-8 py-3.5 md:py-4 rounded-full bg-violet-600 text-white font-medium text-base md:text-lg glow-purple w-full sm:w-auto hover:bg-violet-500 transition-colors cursor-pointer"
            >
              Book a Demo
            </motion.button>
            
            <motion.button 
              onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
              whileHover={{ scale: 1.04, y: -2 }}
              whileTap={{ scale: 0.97 }}
              className="px-8 py-3.5 md:py-4 rounded-full glass border-white/20 text-white font-medium text-base md:text-lg w-full sm:w-auto hover:bg-white/10 transition-colors cursor-pointer"
            >
              Explore Platform
            </motion.button>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
