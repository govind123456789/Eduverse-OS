import { useRef, useState } from 'react';
import { motion, useInView, AnimatePresence } from 'framer-motion';
import { ClipboardList, School, Award, Bus, Camera, BookOpen, Calendar, MessageSquare, GraduationCap, X } from 'lucide-react';

const tileDetails: Record<string, string> = {
  Homework: 'Aarav has 1 pending Math assignment due tomorrow. Teachers post assignments the moment they\'re assigned.',
  Attendance: 'Aarav was marked Present today at 8:02 AM. Full attendance history is available anytime.',
  Exams: 'Latest result: Science Test 94/100. Grade trends are tracked across every term.',
  Transport: 'Bus #42 is en route home, ETA 4:45 PM. Live GPS tracking for every route.',
  Gallery: '3 new photos were added from Sports Day. Every school moment, saved automatically.',
  Messages: 'No unread messages. Direct line to teachers and school administration.',
};

const notifications = [
  { id: 1, title: 'Homework Reminder', desc: 'Aarav has pending Math assignment', icon: <ClipboardList size={20} className="text-amber-400" />, bg: 'bg-amber-500/20' },
  { id: 2, title: 'Attendance', desc: 'Aarav marked Present ✓', icon: <School size={20} className="text-emerald-400" />, bg: 'bg-emerald-500/20' },
  { id: 3, title: 'Test Score', desc: 'Science Test: 94/100', icon: <Award size={20} className="text-cyan-400" />, bg: 'bg-cyan-500/20' },
  { id: 4, title: 'Transport', desc: 'Bus #42 en route home', icon: <Bus size={20} className="text-violet-400" />, bg: 'bg-violet-500/20' },
  { id: 5, title: 'Gallery', desc: '3 new photos from Sports Day', icon: <Camera size={20} className="text-pink-400" />, bg: 'bg-pink-500/20' },
];

export default function ParentStory() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-20%" });
  const [activeTile, setActiveTile] = useState<string | null>(null);

  return (
    <section id="parent" className="py-20 md:py-32 min-h-[100dvh] flex items-center relative z-10" ref={ref}>
      <div className="max-w-7xl mx-auto px-6 md:px-12 w-full grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16 items-center">
        
        {/* Left: Text */}
        <div>
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6 }}
            className="mb-10 md:mb-12 text-center lg:text-left"
          >
            <span className="text-cyan-400 font-medium tracking-widest uppercase text-sm mb-4 block">4:30 PM</span>
            <h2 className="text-4xl md:text-5xl font-bold mb-4 md:mb-6">
              Parents Stay <span className="gradient-text-cool">Connected.</span>
            </h2>
            <p className="text-base md:text-lg text-slate-400 mb-8 max-w-md mx-auto lg:mx-0">
              No more guessing. Homework, attendance, buses, and achievements — beautifully organized in one place.
            </p>
          </motion.div>

          <motion.div 
            initial={{ opacity: 0 }} animate={isInView ? { opacity: 1 } : {}} transition={{ delay: 0.4 }}
            className="grid grid-cols-3 gap-3 md:gap-4 max-w-md mx-auto lg:mx-0"
          >
            {['Homework', 'Attendance', 'Exams', 'Transport', 'Gallery', 'Messages'].map((item, i) => {
              const icons = [
                <BookOpen size={20} className="text-white" />,
                <Calendar size={20} className="text-white" />,
                <GraduationCap size={20} className="text-white" />,
                <Bus size={20} className="text-white" />,
                <Camera size={20} className="text-white" />,
                <MessageSquare size={20} className="text-white" />
              ];
              return (
              <motion.button
                type="button"
                key={item}
                onClick={() => setActiveTile(item)}
                initial={{ y: 20, opacity: 0 }}
                animate={isInView ? { y: 0, opacity: 1 } : {}}
                transition={{ delay: 0.5 + i * 0.1 }}
                whileHover={{ y: -2 }}
                whileTap={{ scale: 0.96 }}
                className="glass rounded-xl p-3 md:p-4 flex flex-col items-center justify-center text-center gap-1.5 md:gap-2 hover:bg-white/10 transition-colors cursor-pointer"
              >
                <div className="w-8 h-8 md:w-10 md:h-10 rounded-full bg-white/5 flex items-center justify-center">
                  {icons[i]}
                </div>
                <span className="text-[10px] md:text-xs text-slate-300 font-medium">{item}</span>
              </motion.button>
            )})}
          </motion.div>
        </div>

        <AnimatePresence>
          {activeTile && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="fixed inset-0 z-[200] bg-black/60 backdrop-blur-sm flex items-center justify-center p-6"
              onClick={() => setActiveTile(null)}
            >
              <motion.div
                initial={{ opacity: 0, scale: 0.95, y: 10 }}
                animate={{ opacity: 1, scale: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.95, y: 10 }}
                onClick={(e) => e.stopPropagation()}
                className="glass-strong rounded-2xl p-6 md:p-8 max-w-sm w-full border border-white/10 relative"
              >
                <button
                  type="button"
                  onClick={() => setActiveTile(null)}
                  className="absolute top-4 right-4 text-slate-400 hover:text-white transition-colors"
                  aria-label="Close"
                >
                  <X size={18} />
                </button>
                <h3 className="text-lg md:text-xl font-bold mb-2 gradient-text-cool">{activeTile}</h3>
                <p className="text-sm md:text-base text-slate-300">{tileDetails[activeTile]}</p>
              </motion.div>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Right: Phone Mockup */}
        <div className="flex justify-center lg:justify-end perspective-[1000px] mt-8 lg:mt-0">
          <motion.div 
            initial={{ rotateY: -20, rotateX: 10, y: 50, opacity: 0 }}
            animate={isInView ? { rotateY: -10, rotateX: 5, y: 0, opacity: 1 } : {}}
            transition={{ duration: 1, type: "spring", bounce: 0.4 }}
            className="w-full max-w-[300px] aspect-[1/2] md:w-[320px] md:h-[650px] bg-[#000] rounded-[2.5rem] md:rounded-[3rem] border-[6px] md:border-[8px] border-slate-800 relative shadow-2xl overflow-hidden"
          >
            {/* Notch */}
            <div className="absolute top-0 left-1/2 -translate-x-1/2 w-24 md:w-32 h-5 md:h-6 bg-slate-800 rounded-b-xl z-30" />
            
            {/* Screen Content */}
            <div className="absolute inset-0 bg-[#050816] flex flex-col">
              
              {/* App Header */}
              <div className="pt-10 md:pt-12 pb-4 md:pb-6 px-5 md:px-6 glass border-b border-white/5 z-20 shadow-md">
                <h3 className="text-white font-semibold text-base md:text-lg">Aarav's Day</h3>
                <p className="text-slate-400 text-[10px] md:text-xs mt-0.5 md:mt-1">Grade 8B · EduVerse</p>
              </div>

              {/* Notification Stream */}
              <div className="flex-1 overflow-y-auto relative p-3 md:p-4 pb-8 md:pb-0 hide-scrollbar">
                <div className="absolute top-0 left-0 right-0 h-4 bg-gradient-to-b from-[#050816] to-transparent pointer-events-none z-10" />
                
                <div className="space-y-3 md:space-y-4 pt-2">
                  {notifications.map((notif, i) => (
                    <motion.div
                      key={notif.id}
                      initial={{ opacity: 0, y: 50 }}
                      animate={isInView ? { opacity: 1, y: 0 } : {}}
                      transition={{ duration: 0.5, delay: 1 + i * 0.2 }}
                      className="glass p-3 md:p-4 rounded-xl md:rounded-2xl border-white/5 flex items-start gap-2.5 md:gap-3"
                    >
                      <div className={`w-8 h-8 md:w-10 md:h-10 rounded-full ${notif.bg} flex items-center justify-center shrink-0`}>
                        {notif.icon}
                      </div>
                      <div>
                        <h4 className="text-white text-xs md:text-sm font-medium">{notif.title}</h4>
                        <p className="text-slate-400 text-[10px] md:text-xs mt-1 leading-snug">{notif.desc}</p>
                      </div>
                    </motion.div>
                  ))}
                </div>
              </div>
            </div>
            
            {/* Glare effect */}
            <div className="absolute inset-0 bg-gradient-to-tr from-white/0 via-white/5 to-white/0 pointer-events-none z-40" />
          </motion.div>
        </div>

      </div>
    </section>
  );
}
