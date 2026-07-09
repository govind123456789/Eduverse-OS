import { useRef, useState } from 'react';
import { motion, AnimatePresence, useInView } from 'framer-motion';
import classroomImg from '../../assets/classroom.jpg';

const subjects = [
  { id: 'science', name: 'Science', icon: '🧬', color: 'emerald', desc: 'Molecular structures and biology' },
  { id: 'physics', name: 'Physics', icon: '⚛️', color: 'cyan', desc: 'Laws of motion and the cosmos' },
  { id: 'math', name: 'Math', icon: '📐', color: 'violet', desc: 'Calculus and geometry' },
  { id: 'history', name: 'History', icon: '🏛️', color: 'amber', desc: 'Ancient civilizations and timelines' },
  { id: 'language', name: 'Language', icon: '🔤', color: 'rose', desc: 'Linguistics and literature' },
  { id: 'geography', name: 'Geography', icon: '🌍', color: 'blue', desc: 'Earth sciences and maps' },
];

export default function Classroom() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-20%" });
  const [activeTab, setActiveTab] = useState(subjects[0].id);

  return (
    <section id="classroom" className="py-32 min-h-[100dvh] flex items-center relative z-10" ref={ref}>
      {/* Background Image */}
      <div 
        className="absolute inset-0 opacity-10 pointer-events-none bg-cover bg-center"
        style={{ backgroundImage: `url(${classroomImg})` }}
      />
      <div className="absolute inset-0 bg-gradient-to-b from-[#050816] via-transparent to-[#050816] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6 md:px-12 w-full relative z-10">
        
        <div className="text-center mb-16">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6 }}
          >
            <span className="text-violet-400 font-medium tracking-widest uppercase text-sm mb-4 block">9:00 AM</span>
            <h2 className="text-4xl md:text-6xl font-bold mb-4">
              Learning Should Be <br />
              <span className="gradient-text">Experienced.</span>
            </h2>
          </motion.div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch h-full min-h-[600px]">
          
          {/* Left: 3D Visualization */}
          <motion.div 
            initial={{ opacity: 0, scale: 0.95 }}
            animate={isInView ? { opacity: 1, scale: 1 } : {}}
            transition={{ duration: 0.8 }}
            className="lg:col-span-8 relative rounded-[2rem] glass border-white/10 overflow-hidden flex items-center justify-center min-h-[400px]"
          >
            <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(255,255,255,0.03),transparent)]" />
            
            <AnimatePresence mode="wait">
              {activeTab === 'science' && (
                <motion.div key="science" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="relative w-full h-full flex items-center justify-center">
                  <motion.div animate={{ rotate: 360 }} transition={{ duration: 40, repeat: Infinity, ease: "linear" }} className="relative w-64 h-64">
                    <svg className="w-full h-full overflow-visible">
                      <path d="M 128 128 L 64 64 M 128 128 L 192 64 M 128 128 L 128 200" stroke="rgba(16,185,129,0.5)" strokeWidth="2" />
                      <circle cx="128" cy="128" r="20" fill="#10B981" className="glow-cyan" />
                      <circle cx="64" cy="64" r="15" fill="#06B6D4" />
                      <circle cx="192" cy="64" r="15" fill="#8B5CF6" />
                      <circle cx="128" cy="200" r="15" fill="#3B82F6" />
                    </svg>
                  </motion.div>
                </motion.div>
              )}
              
              {activeTab === 'physics' && (
                <motion.div key="physics" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="relative w-full h-full flex items-center justify-center">
                  <div className="w-16 h-16 rounded-full bg-amber-500 glow-purple absolute z-10" />
                  <motion.div animate={{ rotate: 360 }} transition={{ duration: 10, repeat: Infinity, ease: "linear" }} className="absolute w-48 h-48 border border-white/10 rounded-full flex items-center">
                    <div className="w-4 h-4 bg-cyan-400 rounded-full -translate-x-2" />
                  </motion.div>
                  <motion.div animate={{ rotate: -360 }} transition={{ duration: 20, repeat: Infinity, ease: "linear" }} className="absolute w-80 h-80 border border-white/10 rounded-full flex items-center justify-end">
                    <div className="w-6 h-6 bg-rose-400 rounded-full translate-x-3" />
                  </motion.div>
                </motion.div>
              )}
              
              {activeTab === 'math' && (
                <motion.div key="math" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="relative w-full h-full flex items-center justify-center">
                  {['E=mc²', '∫', '∇×B', 'π', '∑', '√'].map((eq, i) => (
                    <motion.div 
                      key={eq}
                      initial={{ scale: 0, opacity: 0 }}
                      animate={{ 
                        scale: 1, 
                        opacity: 0.8,
                        x: Math.sin(i) * 100,
                        y: Math.cos(i) * 100,
                      }}
                      transition={{ duration: 1, delay: i * 0.1 }}
                      className="absolute text-4xl md:text-6xl font-serif text-violet-400 font-bold"
                    >
                      {eq}
                    </motion.div>
                  ))}
                </motion.div>
              )}
              
              {activeTab === 'history' && (
                <motion.div key="history" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="relative w-full h-full flex items-center justify-center perspective-[1000px]">
                  <motion.div 
                    initial={{ rotateX: 60, y: 50, opacity: 0 }}
                    animate={{ rotateX: 30, y: 0, opacity: 1 }}
                    className="w-96 h-96 border border-amber-500/30 grid grid-cols-4 grid-rows-4"
                  >
                    {[...Array(16)].map((_, i) => (
                      <div key={i} className="border border-amber-500/10 flex items-center justify-center text-amber-500/30 text-2xl">
                        {i % 3 === 0 ? '🏛️' : i % 5 === 0 ? '🏺' : ''}
                      </div>
                    ))}
                  </motion.div>
                </motion.div>
              )}
              
              {activeTab === 'language' && (
                <motion.div key="language" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="relative w-full h-full flex items-center justify-center">
                  {['A', 'あ', 'α', 'Б', 'א', 'Ж', '字', 'Ω'].map((char, i) => (
                    <motion.div 
                      key={char}
                      animate={{ 
                        y: [0, -20, 0],
                        opacity: [0.3, 1, 0.3]
                      }}
                      transition={{ duration: 3, delay: i * 0.3, repeat: Infinity }}
                      className="absolute text-5xl text-rose-400 font-bold"
                      style={{
                        left: `${20 + Math.random() * 60}%`,
                        top: `${20 + Math.random() * 60}%`
                      }}
                    >
                      {char}
                    </motion.div>
                  ))}
                </motion.div>
              )}
              
              {activeTab === 'geography' && (
                <motion.div key="geography" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="relative w-full h-full flex items-center justify-center">
                  <motion.div 
                    animate={{ rotateY: 360 }}
                    transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
                    className="w-64 h-64 rounded-full shadow-[inset_-20px_-20px_40px_rgba(0,0,0,0.8),0_0_30px_rgba(59,130,246,0.3)] bg-[radial-gradient(ellipse_at_30%_30%,_#3b82f6_0%,_#1e3a8a_100%)] relative overflow-hidden"
                  >
                    {/* Simulated continents */}
                    <div className="absolute top-10 left-10 w-24 h-16 bg-emerald-500/40 blur-md rounded-[40%_60%_70%_30%]" />
                    <div className="absolute bottom-10 right-10 w-32 h-20 bg-emerald-500/40 blur-md rounded-[50%_40%_30%_60%]" />
                  </motion.div>
                </motion.div>
              )}
            </AnimatePresence>
            
          </motion.div>

          {/* Right: Tabs */}
          <motion.div 
            initial={{ opacity: 0, x: 30 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.3 }}
            className="lg:col-span-4 flex flex-col gap-3"
          >
            {subjects.map((subject) => {
              const isActive = activeTab === subject.id;
              return (
                <button
                  key={subject.id}
                  onClick={() => setActiveTab(subject.id)}
                  className={`p-5 rounded-2xl border text-left transition-all duration-300 relative overflow-hidden ${
                    isActive 
                      ? `glass border-${subject.color}-500/50 bg-${subject.color}-500/10` 
                      : 'border-white/5 hover:bg-white/5 bg-transparent'
                  }`}
                >
                  <div className="flex items-center gap-4 relative z-10">
                    <div className={`w-12 h-12 rounded-full flex items-center justify-center text-2xl ${isActive ? `bg-${subject.color}-500/20` : 'bg-white/5'}`}>
                      {subject.icon}
                    </div>
                    <div>
                      <h4 className={`font-semibold ${isActive ? 'text-white' : 'text-slate-300'}`}>{subject.name}</h4>
                      <p className="text-sm text-slate-500">{subject.desc}</p>
                    </div>
                    {isActive && (
                      <motion.div 
                        layoutId="activeTabDot"
                        className={`absolute right-6 w-2 h-2 rounded-full bg-${subject.color}-400 shadow-[0_0_10px_currentColor]`}
                      />
                    )}
                  </div>
                </button>
              );
            })}
          </motion.div>

        </div>
      </div>
    </section>
  );
}
