import { useRef } from 'react';
import { motion, useInView } from 'framer-motion';

const notifications = [
  { id: 1, title: 'Homework Reminder', desc: 'Aarav has pending Math assignment', icon: '📝', color: 'text-amber-400', bg: 'bg-amber-500/20' },
  { id: 2, title: 'Attendance', desc: 'Aarav marked Present ✓', icon: '🏫', color: 'text-emerald-400', bg: 'bg-emerald-500/20' },
  { id: 3, title: 'Test Score', desc: 'Science Test: 94/100 🌟', icon: '💯', color: 'text-cyan-400', bg: 'bg-cyan-500/20' },
  { id: 4, title: 'Transport', desc: 'Bus #42 en route home', icon: '🚌', color: 'text-violet-400', bg: 'bg-violet-500/20' },
  { id: 5, title: 'Gallery', desc: '3 new photos from Sports Day', icon: '📸', color: 'text-pink-400', bg: 'bg-pink-500/20' },
];

export default function ParentStory() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-20%" });

  return (
    <section id="parent" className="py-32 min-h-[100dvh] flex items-center relative z-10" ref={ref}>
      <div className="max-w-7xl mx-auto px-6 md:px-12 w-full grid grid-cols-1 md:grid-cols-2 gap-16 items-center">
        
        {/* Left: Text */}
        <div>
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6 }}
            className="mb-12"
          >
            <span className="text-cyan-400 font-medium tracking-widest uppercase text-sm mb-4 block">4:30 PM</span>
            <h2 className="text-4xl md:text-5xl font-bold mb-6">
              Parents Stay <span className="gradient-text-cool">Connected.</span>
            </h2>
            <p className="text-lg text-slate-400 mb-8 max-w-md">
              No more guessing. Homework, attendance, buses, and achievements — beautifully organized in one place.
            </p>
          </motion.div>

          <motion.div 
            initial={{ opacity: 0 }} animate={isInView ? { opacity: 1 } : {}} transition={{ delay: 0.4 }}
            className="grid grid-cols-3 gap-4 max-w-md"
          >
            {['Homework', 'Attendance', 'Exams', 'Transport', 'Gallery', 'Messages'].map((item, i) => (
              <motion.div 
                key={item}
                initial={{ y: 20, opacity: 0 }}
                animate={isInView ? { y: 0, opacity: 1 } : {}}
                transition={{ delay: 0.5 + i * 0.1 }}
                className="glass rounded-xl p-4 flex flex-col items-center justify-center text-center gap-2 hover:bg-white/10 transition-colors cursor-pointer"
              >
                <div className="w-10 h-10 rounded-full bg-white/5 flex items-center justify-center text-xl">
                  {['📚','📅','A+','🚌','🖼️','💬'][i]}
                </div>
                <span className="text-xs text-slate-300 font-medium">{item}</span>
              </motion.div>
            ))}
          </motion.div>
        </div>

        {/* Right: Phone Mockup */}
        <div className="flex justify-center md:justify-end perspective-[1000px]">
          <motion.div 
            initial={{ rotateY: -20, rotateX: 10, y: 50, opacity: 0 }}
            animate={isInView ? { rotateY: -10, rotateX: 5, y: 0, opacity: 1 } : {}}
            transition={{ duration: 1, type: "spring", bounce: 0.4 }}
            className="w-[320px] h-[650px] bg-[#000] rounded-[3rem] border-[8px] border-slate-800 relative shadow-2xl overflow-hidden"
          >
            {/* Notch */}
            <div className="absolute top-0 left-1/2 -translate-x-1/2 w-32 h-6 bg-slate-800 rounded-b-xl z-30" />
            
            {/* Screen Content */}
            <div className="absolute inset-0 bg-[#050816] flex flex-col">
              
              {/* App Header */}
              <div className="pt-12 pb-6 px-6 glass border-b border-white/5 z-20 shadow-md">
                <h3 className="text-white font-semibold text-lg">Aarav's Day</h3>
                <p className="text-slate-400 text-xs mt-1">Grade 8B · EduVerse</p>
              </div>

              {/* Notification Stream */}
              <div className="flex-1 overflow-hidden relative p-4">
                <div className="absolute inset-0 bg-gradient-to-b from-transparent via-transparent to-[#050816] pointer-events-none z-10" />
                
                <div className="space-y-4 pt-4">
                  {notifications.map((notif, i) => (
                    <motion.div
                      key={notif.id}
                      initial={{ opacity: 0, y: 50 }}
                      animate={isInView ? { opacity: 1, y: 0 } : {}}
                      transition={{ duration: 0.5, delay: 1 + i * 0.2 }}
                      className="glass p-4 rounded-2xl border-white/5 flex items-start gap-3"
                    >
                      <div className={`w-10 h-10 rounded-full ${notif.bg} ${notif.color} flex items-center justify-center shrink-0`}>
                        {notif.icon}
                      </div>
                      <div>
                        <h4 className="text-white text-sm font-medium">{notif.title}</h4>
                        <p className="text-slate-400 text-xs mt-1 leading-snug">{notif.desc}</p>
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
