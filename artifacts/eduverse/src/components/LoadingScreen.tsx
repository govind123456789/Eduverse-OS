import { motion } from 'framer-motion';

export default function LoadingScreen() {
  return (
    <motion.div 
      exit={{ opacity: 0, scale: 0.95 }}
      transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
      className="fixed inset-0 z-[10000] bg-[#050816] flex flex-col items-center justify-center"
    >
      <div className="relative flex flex-col items-center">
        <div className="relative w-24 h-24 flex items-center justify-center mb-8">
          <div className="absolute inset-0 rounded-full border-2 border-violet-500/20 border-t-violet-500 animate-spin" />
          <div className="absolute inset-0 rounded-full border border-cyan-500/10 border-l-cyan-500 animate-spin" style={{ animationDirection: 'reverse', animationDuration: '2s' }} />
          <div className="w-16 h-16 bg-violet-500/10 rounded-full flex items-center justify-center glow-purple">
            <span className="text-4xl font-bold gradient-text">E</span>
          </div>
        </div>
        
        <h1 className="text-2xl font-bold tracking-[0.2em] mb-2 gradient-text">EDUVERSE</h1>
        <p className="text-slate-400 text-sm tracking-widest uppercase mb-12">The Operating System for Modern Education</p>
        
        <div className="w-64 h-1 bg-white/10 rounded-full overflow-hidden">
          <motion.div 
            initial={{ width: 0 }}
            animate={{ width: "100%" }}
            transition={{ duration: 1.8, ease: "easeInOut" }}
            className="h-full bg-gradient-to-r from-violet-500 to-cyan-500 glow-purple"
          />
        </div>
        
        <div className="flex gap-2 mt-6">
          {[0, 1, 2].map((i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0.3, y: 0 }}
              animate={{ opacity: 1, y: -4 }}
              transition={{ duration: 0.5, repeat: Infinity, repeatType: "mirror", delay: i * 0.15 }}
              className="w-1.5 h-1.5 rounded-full bg-violet-400"
            />
          ))}
        </div>
      </div>
    </motion.div>
  );
}
