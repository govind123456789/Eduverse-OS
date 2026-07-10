import React, { useRef } from "react";
import { motion, useScroll, useTransform } from "framer-motion";

const panels = [
  {
    id: "01",
    eyebrow: "MORNING · 6:00 AM",
    title: "Every Great Future Begins",
    image: "/__mockup/images/classroom.jpg",
    description: "The campus awakens. Systems online. Data synchronized for the day ahead."
  },
  {
    id: "02",
    eyebrow: "CAMPUS · 8:30 AM",
    title: "Seamless Arrival",
    image: "/__mockup/images/lab.jpg",
    description: "Bus tracking, attendance, and security protocols operating in perfect harmony."
  },
  {
    id: "03",
    eyebrow: "CLASSROOM · 10:15 AM",
    title: "Immersive Learning",
    image: "/__mockup/images/classroom.jpg",
    description: "Interactive environments that adapt to every student's unique pace and style."
  },
  {
    id: "04",
    eyebrow: "AI TUTOR · 2:00 PM",
    title: "Personalized Guidance",
    image: "/__mockup/images/cosmos.jpg",
    description: "An intelligent companion for every learner, available anytime, anywhere."
  },
  {
    id: "05",
    eyebrow: "ECOSYSTEM · 5:00 PM",
    title: "Connected Community",
    image: "/__mockup/images/lab.jpg",
    description: "Parents, teachers, and students united in a single, transparent platform."
  }
];

export default function HorizontalReel() {
  const targetRef = useRef<HTMLDivElement>(null);
  
  // Track scroll position over the 500vh container
  const { scrollYProgress } = useScroll({
    target: targetRef,
    offset: ["start start", "end end"]
  });

  // Track moves from 0% to -80% of its own width (since it's 500% wide, 80% is exactly 4 panels)
  const x = useTransform(scrollYProgress, [0, 1], ["0%", "-80%"]);

  return (
    <div className="bg-[#050816] text-white min-h-screen font-sans selection:bg-[#8B5CF6] selection:text-white">
      {/* Intro hero to establish scroll context */}
      <div className="h-screen flex flex-col items-center justify-center relative overflow-hidden">
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,_var(--tw-gradient-stops))] from-[#8B5CF6]/20 via-[#050816] to-[#050816] z-0" />
        <div className="z-10 text-center space-y-6 max-w-3xl px-6">
          <p className="text-[#06B6D4] text-sm font-bold tracking-[0.3em] uppercase">EduVerse Reel</p>
          <h1 className="text-5xl md:text-7xl font-bold tracking-tighter">
            Experience the <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#8B5CF6] to-[#06B6D4]">Ecosystem</span>
          </h1>
          <p className="text-[#94A3B8] text-lg md:text-xl max-w-xl mx-auto">
            Scroll down to scrub through a day in the life of a modern connected campus.
          </p>
        </div>
        
        {/* Scroll indicator */}
        <div className="absolute bottom-12 left-1/2 -translate-x-1/2 flex flex-col items-center gap-4 animate-bounce">
          <span className="text-xs tracking-[0.2em] text-[#94A3B8] uppercase">Scroll</span>
          <div className="w-px h-12 bg-gradient-to-b from-[#8B5CF6] to-transparent" />
        </div>
      </div>

      {/* The Scroll Stage */}
      <div ref={targetRef} className="h-[500vh] relative bg-[#050816]">
        {/* Sticky container that locks into the viewport */}
        <div className="sticky top-0 h-screen flex items-center overflow-hidden border-y border-white/5">
          {/* Static cinematic vignette overlay */}
          <div className="absolute inset-0 pointer-events-none z-20 shadow-[inset_0_0_150px_rgba(5,8,22,1)]" />
          
          {/* Moving Track */}
          <motion.div style={{ x }} className="flex w-[500%] h-full relative z-10">
            
            {/* Top Sprockets across the entire track */}
            <div 
              className="absolute top-2 md:top-4 left-0 w-full h-8 opacity-20 mix-blend-screen pointer-events-none"
              style={{
                backgroundImage: `radial-gradient(circle, #ffffff 2.5px, transparent 3px)`,
                backgroundSize: `32px 100%`,
                backgroundRepeat: `repeat-x`
              }}
            />
            {/* Bottom Sprockets across the entire track */}
            <div 
              className="absolute bottom-2 md:bottom-4 left-0 w-full h-8 opacity-20 mix-blend-screen pointer-events-none"
              style={{
                backgroundImage: `radial-gradient(circle, #ffffff 2.5px, transparent 3px)`,
                backgroundSize: `32px 100%`,
                backgroundRepeat: `repeat-x`
              }}
            />

            {panels.map((panel, idx) => (
              <div key={panel.id} className="w-1/5 h-full flex-shrink-0 relative flex flex-col justify-center px-6 md:px-24 border-r border-white/10 group">
                
                {/* Frame counter */}
                <div className="absolute top-16 left-6 md:left-24 text-[#94A3B8] font-mono text-sm tracking-widest flex items-center gap-4">
                  <span className="text-white">FRM {panel.id}</span>
                  <span className="w-8 h-px bg-white/20" />
                  <span>05</span>
                </div>

                {/* Vertical frame sync markings */}
                <div className="absolute left-4 inset-y-0 w-12 flex-col items-center justify-between py-32 opacity-10 font-mono text-[10px] transform -rotate-180 [writing-mode:vertical-rl] pointer-events-none hidden md:flex tracking-[0.3em]">
                  <span>SYNC / {panel.id}</span>
                  <span>{panel.eyebrow}</span>
                </div>

                <div className="max-w-7xl mx-auto w-full grid grid-cols-1 md:grid-cols-12 gap-8 md:gap-16 items-center z-10 pt-12 md:pt-0">
                  
                  {/* Left: Content */}
                  <div className="md:col-span-5 space-y-6 md:space-y-8 relative order-2 md:order-1">
                    {/* Decorative node */}
                    <div className="absolute -left-10 top-2 w-4 h-4 rounded-full border border-[#06B6D4] bg-[#050816] hidden md:flex items-center justify-center">
                        <div className="w-1 h-1 bg-[#06B6D4] rounded-full group-hover:animate-ping" />
                    </div>

                    <p className="text-[#06B6D4] text-xs md:text-sm font-bold tracking-[0.2em] uppercase flex items-center gap-3">
                        <span className="w-6 h-px bg-[#06B6D4]" />
                        {panel.eyebrow}
                    </p>
                    <h2 className="text-4xl md:text-6xl font-bold text-white leading-[1.1] tracking-tight">
                        {panel.title.split(' ').map((word, i) => {
                            const highlight = ['Learning', 'Begins', 'Community', 'Arrival', 'Guidance'].includes(word);
                            return highlight ? 
                            <span key={i} className="text-transparent bg-clip-text bg-gradient-to-r from-[#8B5CF6] to-[#06B6D4] inline-block">{word} </span> : 
                            <span key={i}>{word} </span>
                        })}
                    </h2>
                    <p className="text-[#94A3B8] text-base md:text-lg leading-relaxed max-w-md">
                        {panel.description}
                    </p>
                  </div>

                  {/* Right: Media */}
                  <div className="md:col-span-7 relative order-1 md:order-2">
                    <div className="relative aspect-[16/9] md:aspect-[21/9] rounded-sm overflow-hidden border border-white/10 bg-[#050816] shadow-[0_0_50px_rgba(139,92,246,0.1)]">
                        
                        {/* Cinematic color grade */}
                        <div className="absolute inset-0 bg-gradient-to-tr from-[#8B5CF6]/30 via-transparent to-[#06B6D4]/30 mix-blend-color z-10 pointer-events-none group-hover:opacity-60 transition-opacity duration-1000" />
                        
                        <img 
                            src={panel.image} 
                            alt={panel.title} 
                            className="w-full h-full object-cover scale-105 group-hover:scale-100 transition-transform duration-[1.5s] ease-out opacity-70 group-hover:opacity-100 grayscale-[50%] group-hover:grayscale-0" 
                        />

                        {/* Record indicator */}
                        <div className="absolute top-4 right-4 z-30 flex items-center gap-2 bg-[#050816]/50 px-2 py-1 rounded backdrop-blur-sm border border-white/5">
                            <div className="w-2 h-2 rounded-full bg-red-500 animate-pulse" />
                            <span className="text-[10px] font-mono tracking-widest text-red-500">REC</span>
                        </div>
                        
                        {/* Timecode */}
                        <div className="absolute bottom-4 left-4 z-30 font-mono text-[10px] tracking-widest text-white/50 bg-[#050816]/50 px-2 py-1 rounded backdrop-blur-sm border border-white/5">
                            TC: 0{panel.id}:42:15:00
                        </div>
                    </div>
                  </div>

                </div>
              </div>
            ))}
          </motion.div>
        </div>
      </div>

      {/* Closing Section */}
      <div className="min-h-screen flex flex-col items-center justify-center bg-[#050816] relative border-t border-white/10 z-20 overflow-hidden">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_bottom,_var(--tw-gradient-stops))] from-[#06B6D4]/10 via-[#050816] to-[#050816] z-0" />
        
        <div className="z-10 text-center space-y-10 max-w-2xl px-6">
          <div className="w-16 h-16 rounded-full bg-gradient-to-tr from-[#8B5CF6] to-[#06B6D4] mx-auto flex items-center justify-center opacity-80 blur-[2px] shadow-[0_0_50px_rgba(139,92,246,0.5)]">
             <div className="w-8 h-8 bg-[#050816] rounded-full" />
          </div>
          <h2 className="text-4xl md:text-6xl font-bold tracking-tight text-white">The Story Continues</h2>
          <p className="text-[#94A3B8] text-lg">
            Every day is a new reel. Equip your campus with the tools to write a better future.
          </p>
          <button className="bg-gradient-to-r from-[#8B5CF6] to-[#06B6D4] text-white px-10 py-4 rounded-full font-bold tracking-widest uppercase text-sm hover:scale-105 transition-all duration-300 shadow-[0_0_30px_rgba(139,92,246,0.3)] hover:shadow-[0_0_50px_rgba(6,182,212,0.5)]">
            Initialize EduVerse
          </button>
        </div>
      </div>
    </div>
  );
}
