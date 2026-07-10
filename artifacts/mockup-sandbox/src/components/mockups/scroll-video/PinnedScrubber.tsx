import React, { useRef, useState } from 'react';
import { motion, useScroll, useTransform, useMotionValueEvent } from 'framer-motion';

const frames = [
  {
    chapter: "Morning",
    time: "6:00 AM",
    title: "Every Great Future",
    subtitle: "Begins With One School Day",
    image: "/__mockup/images/cosmos.jpg",
  },
  {
    chapter: "Campus",
    time: "8:30 AM",
    title: "The Ecosystem",
    subtitle: "Arrive into a thriving environment of learning",
    image: "/__mockup/images/classroom.jpg",
  },
  {
    chapter: "Classroom",
    time: "10:15 AM",
    title: "Discover New Worlds",
    subtitle: "Inside every lesson and experiment",
    image: "/__mockup/images/lab.jpg",
  },
  {
    chapter: "AI",
    time: "2:00 PM",
    title: "Personal Tutor",
    subtitle: "AI guiding every step of the journey",
    image: "/__mockup/images/cosmos.jpg",
  },
  {
    chapter: "Community",
    time: "4:00 PM",
    title: "Connected System",
    subtitle: "Bringing parents, students, and educators together",
    image: "/__mockup/images/classroom.jpg",
  }
];

function useFrameOpacity(progress: any, index: number, total: number) {
  const start = index / total;
  const end = (index + 1) / total;
  
  const fadeInStart = Math.max(0, start - 0.05);
  const fadeInEnd = start + 0.05;
  const fadeOutStart = end - 0.05;
  const fadeOutEnd = Math.min(1, end + 0.05);
  
  let input, output;
  if (index === 0) {
    input = [0, fadeOutStart, fadeOutEnd];
    output = [1, 1, 0];
  } else if (index === total - 1) {
    input = [fadeInStart, fadeInEnd, 1];
    output = [0, 1, 1];
  } else {
    input = [fadeInStart, fadeInEnd, fadeOutStart, fadeOutEnd];
    output = [0, 1, 1, 0];
  }
  
  return useTransform(progress, input, output);
}

function useFrameScale(progress: any, index: number, total: number) {
  const start = Math.max(0, (index / total) - 0.1);
  const end = Math.min(1, ((index + 1) / total) + 0.1);
  return useTransform(progress, [start, end], [1, 1.15]);
}

function useTextTransform(progress: any, index: number, total: number) {
  const start = index / total;
  const end = (index + 1) / total;
  
  const fadeInStart = Math.max(0, start - 0.02);
  const fadeInEnd = start + 0.08;
  const fadeOutStart = end - 0.08;
  const fadeOutEnd = Math.min(1, end + 0.02);
  
  let input, outputY, outputOpacity;
  if (index === 0) {
    input = [0, fadeOutStart, fadeOutEnd];
    outputY = [0, 0, -40];
    outputOpacity = [1, 1, 0];
  } else if (index === total - 1) {
    input = [fadeInStart, fadeInEnd, 1];
    outputY = [40, 0, 0];
    outputOpacity = [0, 1, 1];
  } else {
    input = [fadeInStart, fadeInEnd, fadeOutStart, fadeOutEnd];
    outputY = [40, 0, 0, -40];
    outputOpacity = [0, 1, 1, 0];
  }
  
  const y = useTransform(progress, input, outputY);
  const opacity = useTransform(progress, input, outputOpacity);
  
  return { y, opacity };
}

const ChapterLabel = ({ chapter, index, total, progress }: any) => {
  const start = index / total;
  const end = (index + 1) / total;
  const [active, setActive] = useState(index === 0);
  
  useMotionValueEvent(progress, "change", (latest: number) => {
    if (index === total - 1) {
      setActive(latest >= start);
    } else {
      setActive(latest >= start && latest < end);
    }
  });

  return (
    <div 
      className={`text-[10px] md:text-xs font-bold tracking-[0.2em] uppercase transition-all duration-300 ${
        active 
          ? 'text-[#06B6D4] drop-shadow-[0_0_8px_rgba(6,182,212,0.8)] scale-110' 
          : 'text-[#94A3B8]/40'
      }`}
    >
      {chapter}
    </div>
  );
};

const Frame = ({ frame, index, total, progress }: any) => {
  const bgOpacity = useFrameOpacity(progress, index, total);
  const bgScale = useFrameScale(progress, index, total);
  const { y: textY, opacity: textOpacity } = useTextTransform(progress, index, total);

  return (
    <motion.div 
      className="absolute inset-0 w-full h-full pointer-events-none"
      style={{ opacity: bgOpacity }}
    >
      <motion.div
        style={{ scale: bgScale }}
        className="absolute inset-0 z-0 origin-center"
      >
        <div className="absolute inset-0 bg-[#050816]/60 mix-blend-multiply z-10" />
        <div className="absolute inset-0 bg-gradient-to-b from-[#050816] via-transparent to-[#050816] z-10 opacity-90" />
        <div className="absolute inset-0 bg-gradient-to-t from-[#050816] via-[#050816]/20 to-transparent z-10 h-full" />
        <img src={frame.image} alt={frame.title} className="w-full h-full object-cover" />
      </motion.div>

      <motion.div 
        style={{ opacity: textOpacity, y: textY }}
        className="absolute inset-0 flex flex-col items-center justify-center text-center px-6 z-20"
      >
        <p className="text-[#8B5CF6] tracking-[0.3em] text-sm md:text-base font-bold uppercase mb-6 drop-shadow-md">
          {frame.time}
        </p>
        <h2 className="text-5xl md:text-7xl lg:text-8xl font-black text-white mb-6 tracking-tighter leading-[1.1] max-w-5xl">
          {frame.title}
        </h2>
        <p className="text-xl md:text-3xl text-[#94A3B8] max-w-3xl font-light tracking-wide">
          {frame.subtitle}
        </p>
      </motion.div>
    </motion.div>
  );
};

export default function PinnedScrubber() {
  const wrapperRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ 
    target: wrapperRef, 
    offset: ["start start", "end end"] 
  });
  
  const scrubberWidth = useTransform(scrollYProgress, [0, 1], ["0%", "100%"]);
  const total = frames.length;

  return (
    <div className="bg-[#050816] min-h-screen text-white font-sans selection:bg-[#8B5CF6]/30">
      <div className="h-[80vh] flex items-center justify-center flex-col text-center px-4 bg-[#050816] relative z-10">
         <h1 className="text-sm font-bold tracking-[0.3em] uppercase text-[#94A3B8] mb-4">EduVerse OS</h1>
         <p className="text-3xl md:text-5xl font-light text-white mb-12">Scroll to experience a day in the life</p>
         <div className="animate-bounce w-6 h-10 border-2 border-white/20 rounded-full flex justify-center pt-2">
           <div className="w-1 h-2 bg-white/60 rounded-full" />
         </div>
      </div>

      <div ref={wrapperRef} className="h-[500vh] relative">
        <div className="sticky top-0 h-screen w-full overflow-hidden bg-[#050816]">
          {frames.map((frame, index) => (
            <Frame 
              key={index} 
              frame={frame} 
              index={index} 
              total={total} 
              progress={scrollYProgress} 
            />
          ))}

          {/* Timeline UI */}
          <div className="absolute bottom-0 left-0 right-0 h-32 md:h-40 bg-gradient-to-t from-[#050816] via-[#050816]/80 to-transparent flex flex-col justify-end pb-8 px-6 md:px-16 z-50 pointer-events-none">
            <div className="max-w-6xl mx-auto w-full relative">
              
              <div className="flex justify-between relative mb-6">
                {frames.map((f, i) => (
                  <div key={i} className="flex justify-center" style={{ width: '0' }}>
                    <div className="whitespace-nowrap translate-x-[-50%]">
                      <ChapterLabel chapter={f.chapter} index={i} total={total} progress={scrollYProgress} />
                    </div>
                  </div>
                ))}
              </div>

              <div className="relative h-1.5 md:h-2 bg-[#94A3B8]/20 rounded-full w-full backdrop-blur-sm overflow-visible">
                <motion.div 
                  className="absolute top-0 left-0 h-full bg-gradient-to-r from-[#8B5CF6] via-[#06B6D4] to-[#06B6D4] rounded-full shadow-[0_0_15px_rgba(6,182,212,0.6)]" 
                  style={{ width: scrubberWidth }} 
                />
                
                {frames.map((f, i) => (
                  <div 
                    key={i} 
                    className="absolute top-1/2 -translate-y-1/2 w-0.5 h-4 bg-white/40 rounded-full" 
                    style={{ left: `calc(${(i / (total - 1)) * 100}% - 1px)` }} 
                  />
                ))}
                
                <motion.div 
                  className="absolute top-1/2 -translate-y-1/2 w-4 h-4 md:w-5 md:h-5 bg-white rounded-full shadow-[0_0_20px_#06B6D4] flex items-center justify-center z-10" 
                  style={{ left: scrubberWidth, x: '-50%' }} 
                >
                  <div className="w-1.5 h-1.5 bg-[#06B6D4] rounded-full" />
                </motion.div>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="h-[100vh] bg-[#050816] flex flex-col items-center justify-center text-center p-8 z-10 relative border-t border-white/5">
        <div className="max-w-3xl relative">
          <div className="absolute -inset-24 bg-gradient-to-r from-[#8B5CF6]/20 to-[#06B6D4]/20 blur-[100px] rounded-full pointer-events-none" />
          <h2 className="text-5xl md:text-7xl font-bold text-white mb-8 tracking-tight relative z-10">
            Ready to start <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#8B5CF6] to-[#06B6D4]">the journey?</span>
          </h2>
          <p className="text-xl md:text-2xl text-[#94A3B8] mb-12 font-light relative z-10">
            Join the ecosystem that is powering the modern education experience.
          </p>
          <button className="relative z-10 bg-white text-[#050816] px-10 py-5 rounded-full font-bold tracking-widest uppercase text-sm hover:scale-105 transition-all duration-300 shadow-[0_0_40px_rgba(255,255,255,0.2)] hover:shadow-[0_0_60px_rgba(139,92,246,0.6)]">
            Explore EduVerse
          </button>
        </div>
      </div>
    </div>
  );
}
