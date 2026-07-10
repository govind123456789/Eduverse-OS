import { useRef } from 'react';
import { motion, useInView } from 'framer-motion';
import { Bot, FlaskConical, Magnet, Laptop, Printer, BrainCircuit, User } from 'lucide-react';
import labImg from '../../assets/lab.jpg';

const stations = [
  { id: 1, name: 'Robotics', icon: <Bot size={24} />, score: 98, active: true },
  { id: 2, name: 'Chemistry', icon: <FlaskConical size={24} />, score: 100, active: true },
  { id: 3, name: 'Physics', icon: <Magnet size={24} />, score: 95, active: false },
  { id: 4, name: 'Coding', icon: <Laptop size={24} />, score: 100, active: true },
  { id: 5, name: '3D Printing', icon: <Printer size={24} />, score: 92, active: false },
  { id: 6, name: 'AI Kits', icon: <BrainCircuit size={24} />, score: 99, active: true },
];

export default function Lab() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-20%" });

  return (
    <section id="lab" className="py-20 md:py-32 min-h-[100dvh] flex flex-col justify-center relative z-10" ref={ref}>
      {/* Dynamic Background Image */}
      <div 
        className="absolute inset-0 bg-cover bg-center opacity-20 pointer-events-none mix-blend-screen"
        style={{ backgroundImage: `url(${labImg})` }}
      />
      <div className="absolute inset-0 bg-gradient-to-t from-[#050816] via-transparent to-[#050816] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6 md:px-12 w-full relative z-10">
        
        <div className="text-center mb-12 md:mb-16">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6 }}
          >
            <span className="text-cyan-400 font-medium tracking-widest uppercase text-sm mb-4 block">11:00 AM</span>
            <h2 className="text-4xl md:text-6xl font-bold">
              Science Without <span className="gradient-text-cool">Limits.</span>
            </h2>
          </motion.div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 md:gap-8">
          
          {/* Main Visual/Scoreboard */}
          <motion.div 
            initial={{ opacity: 0, x: -30 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="lg:col-span-1 glass-strong p-6 md:p-8 rounded-[2rem] border-cyan-500/30 flex flex-col justify-between relative overflow-hidden"
          >
            <div className="absolute top-0 right-0 w-32 h-32 bg-cyan-500/10 blur-3xl" />
            
            <div>
              <h3 className="text-slate-400 text-xs md:text-sm uppercase tracking-wider font-medium mb-2">Live Safety Score</h3>
              <div className="text-5xl md:text-6xl font-light text-cyan-400 font-mono mb-6 md:mb-8 flex items-baseline gap-2">
                100<span className="text-xl md:text-2xl text-cyan-600">%</span>
              </div>
              
              <div className="space-y-3 md:space-y-4">
                <div className="flex justify-between text-xs md:text-sm">
                  <span className="text-slate-300">Air Quality</span>
                  <span className="text-emerald-400">Excellent</span>
                </div>
                <div className="flex justify-between text-xs md:text-sm">
                  <span className="text-slate-300">Power Draw</span>
                  <span className="text-cyan-400">Normal</span>
                </div>
                <div className="flex justify-between text-xs md:text-sm">
                  <span className="text-slate-300">Equipment</span>
                  <span className="text-emerald-400">All Secure</span>
                </div>
              </div>
            </div>

            <div className="mt-8 md:mt-12 flex -space-x-3 md:-space-x-4">
              {[1,2,3,4,5].map((_,i) => (
                <div key={i} className="w-10 h-10 md:w-12 md:h-12 rounded-full border-2 border-[#050816] bg-slate-800 flex items-center justify-center text-slate-400">
                  <User size={16} />
                </div>
              ))}
              <div className="w-10 h-10 md:w-12 md:h-12 rounded-full border-2 border-[#050816] bg-cyan-500/20 flex items-center justify-center text-[10px] md:text-xs text-cyan-400 font-medium">
                +12
              </div>
            </div>
          </motion.div>

          {/* Grid of Stations */}
          <div className="lg:col-span-2 grid grid-cols-1 sm:grid-cols-2 gap-4">
            {stations.map((station, i) => (
              <motion.div
                key={station.id}
                initial={{ opacity: 0, y: 20 }}
                animate={isInView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.5, delay: 0.3 + i * 0.1 }}
                className="glass p-5 md:p-6 rounded-2xl border-white/5 hover:border-cyan-500/30 transition-colors group relative overflow-hidden"
              >
                <div className="flex items-start justify-between mb-3 md:mb-4">
                  <div className="w-10 h-10 md:w-12 md:h-12 rounded-full bg-white/5 flex items-center justify-center text-xl md:text-2xl group-hover:scale-110 transition-transform">
                    {station.icon}
                  </div>
                  <div className="flex items-center gap-2">
                    <span className="text-[10px] md:text-xs text-slate-500 font-mono">Score {station.score}</span>
                    <div className={`w-1.5 h-1.5 md:w-2 md:h-2 rounded-full ${station.active ? 'bg-emerald-500 glow-cyan' : 'bg-slate-600'}`} />
                  </div>
                </div>
                <h4 className="text-base md:text-lg font-medium text-white mb-1">{station.name}</h4>
                <p className="text-xs md:text-sm text-slate-400">{station.active ? 'Experiment in progress' : 'Station available'}</p>
                
                {/* Decorative lines */}
                {station.active && (
                  <div className="absolute bottom-0 left-0 w-full h-[2px] bg-gradient-to-r from-transparent via-cyan-500/50 to-transparent" />
                )}
              </motion.div>
            ))}
          </div>

        </div>
      </div>
    </section>
  );
}
