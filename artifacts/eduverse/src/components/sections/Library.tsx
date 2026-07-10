import { useEffect, useRef, useState } from 'react';
import { motion, useInView } from 'framer-motion';
import { Search } from 'lucide-react';

export default function Library() {
  const ref = useRef(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const isInView = useInView(ref, { once: true, margin: "-20%" });
  const [searchTerm, setSearchTerm] = useState('');
  const [searchKey, setSearchKey] = useState(0);
  const searches = ["Black Holes", "Photosynthesis", "The French Revolution", "Quantum Physics"];
  const fullSearch = searches[searchKey % searches.length];

  // Typewriter search effect
  useEffect(() => {
    if (!isInView) return;
    let i = 0;
    setSearchTerm('');
    const interval = setInterval(() => {
      setSearchTerm(fullSearch.substring(0, i));
      i++;
      if (i > fullSearch.length) clearInterval(interval);
    }, 100);
    return () => clearInterval(interval);
  }, [isInView, searchKey]);

  // Galaxy Canvas
  useEffect(() => {
    if (!canvasRef.current || !isInView) return;
    const canvas = canvasRef.current;
    const ctx = canvas.getContext('2d')!;
    let rafId: number;

    const resize = () => {
      canvas.width = canvas.offsetWidth;
      canvas.height = canvas.offsetHeight;
    };
    resize();
    window.addEventListener('resize', resize);

    const particles = Array.from({ length: 400 }, () => {
      const angle = Math.random() * Math.PI * 2;
      const radius = Math.random() * (canvas.width > 600 ? 300 : 150);
      return {
        angle,
        radius,
        size: Math.random() * 2,
        speed: 0.001 + Math.random() * 0.002,
        color: Math.random() > 0.5 ? '#8B5CF6' : '#06B6D4'
      };
    });

    const draw = () => {
      ctx.fillStyle = 'rgba(5, 8, 22, 0.2)';
      ctx.fillRect(0, 0, canvas.width, canvas.height);
      
      const cx = canvas.width / 2;
      const cy = canvas.height / 2;

      particles.forEach(p => {
        p.angle += p.speed;
        // Spiral effect
        const x = cx + p.radius * Math.cos(p.angle);
        const y = cy + p.radius * Math.sin(p.angle);
        
        ctx.beginPath();
        ctx.arc(x, y, p.size, 0, Math.PI * 2);
        ctx.fillStyle = p.color;
        ctx.fill();
      });

      rafId = requestAnimationFrame(draw);
    };

    draw();

    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener('resize', resize);
    };
  }, [isInView]);

  const nodes = [
    { label: 'Einstein', x: '20%', y: '30%' },
    { label: 'Gravity', x: '70%', y: '25%' },
    { label: 'Spacetime', x: '80%', y: '60%' },
    { label: 'Stars', x: '30%', y: '70%' },
  ];

  return (
    <section id="library" className="py-20 md:py-32 min-h-[100dvh] flex flex-col items-center justify-center relative z-10 overflow-hidden" ref={ref}>
      
      <canvas ref={canvasRef} className="absolute inset-0 w-full h-full pointer-events-none" />

      <div className="max-w-5xl mx-auto px-6 w-full relative z-20">
        
        <div className="text-center mb-10 md:mb-12">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6 }}
          >
            <span className="text-violet-400 font-medium tracking-widest uppercase text-sm mb-4 block">12:00 PM</span>
            <h2 className="text-4xl md:text-6xl font-bold">
              Every Question Opens <br className="hidden sm:block" />
              <span className="gradient-text text-glow">The Universe.</span>
            </h2>
          </motion.div>
        </div>

        {/* Search Bar */}
        <motion.div 
          initial={{ opacity: 0, scale: 0.9 }}
          animate={isInView ? { opacity: 1, scale: 1 } : {}}
          transition={{ duration: 0.6, delay: 0.3 }}
          className="max-w-2xl mx-auto mb-12 md:mb-16 relative"
        >
          <div className="absolute inset-0 bg-violet-500/20 blur-xl rounded-full" />
          <div className="glass-strong rounded-full p-2 flex items-center border border-violet-500/30 relative z-10">
            <div className="pl-4 md:pl-6 text-violet-400 shrink-0">
              <Search size={20} className="md:w-6 md:h-6" />
            </div>
            <input 
              type="text" 
              value={searchTerm}
              readOnly
              className="w-full bg-transparent border-none text-xl md:text-2xl font-medium text-white px-3 md:px-4 py-3 md:py-4 outline-none font-serif placeholder-slate-600"
              placeholder="Ask anything..."
            />
            <div className="pr-1 md:pr-2 shrink-0">
              <button
                type="button"
                onClick={() => setSearchKey((k) => k + 1)}
                className="bg-violet-600 hover:bg-violet-500 text-white px-6 md:px-8 py-2 md:py-3 rounded-full text-sm md:text-base font-medium transition-colors"
              >
                Search
              </button>
            </div>
          </div>
        </motion.div>

        {/* Knowledge Graph Overlay */}
        <div className="relative h-[250px] md:h-[300px] w-full mt-4 md:mt-8 pointer-events-none">
          {searchTerm === fullSearch && nodes.map((node, i) => (
            <motion.div
              key={node.label}
              initial={{ opacity: 0, scale: 0 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: 1.5 + i * 0.2 }}
              className="absolute glass px-3 py-1.5 md:px-4 md:py-2 rounded-full text-xs md:text-sm font-medium border-violet-500/30 text-violet-100 flex items-center gap-1.5 md:gap-2 glow-purple whitespace-nowrap"
              style={{ left: node.x, top: node.y }}
            >
              <div className="w-1.5 h-1.5 md:w-2 md:h-2 bg-violet-400 rounded-full" />
              {node.label}
            </motion.div>
          ))}
          
          {/* Central concept */}
          {searchTerm === fullSearch && (
            <motion.div
              initial={{ opacity: 0, scale: 0 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: 1.2 }}
              className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 glass-strong px-5 py-2.5 md:px-6 md:py-3 rounded-full text-base md:text-lg font-bold border-cyan-500/50 text-white glow-cyan whitespace-nowrap"
            >
              Event Horizon
            </motion.div>
          )}
        </div>

      </div>

      {/* Books row at bottom */}
      <div className="absolute bottom-0 left-0 w-full flex items-end justify-center gap-1 opacity-40 px-2 md:px-4 overflow-hidden">
        {[...Array(30)].map((_, i) => (
          <motion.div
            key={i}
            initial={{ y: '100%' }}
            animate={isInView ? { y: 0 } : {}}
            transition={{ delay: i * 0.05, duration: 0.5 }}
            className="w-4 md:w-8 rounded-t-sm"
            style={{
              height: `${40 + Math.random() * 100}px`,
              backgroundColor: ['#8B5CF6', '#06B6D4', '#6366F1', '#10B981', '#F59E0B'][Math.floor(Math.random() * 5)],
              opacity: 0.5 + Math.random() * 0.5
            }}
          />
        ))}
      </div>

    </section>
  );
}
