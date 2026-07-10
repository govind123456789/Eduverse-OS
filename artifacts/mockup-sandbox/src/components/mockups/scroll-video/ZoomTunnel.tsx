import React, { useRef } from "react";
import { motion, useScroll, useTransform } from "framer-motion";

function lerp(inMin: number, inMax: number, outMin: number, outMax: number, t: number) {
  if (t <= inMin) return outMin;
  if (t >= inMax) return outMax;
  if (inMax - inMin < 1e-6) return outMax;
  return outMin + (outMax - outMin) * ((t - inMin) / (inMax - inMin));
}

function multiLerp(t: number, inputs: number[], outputs: number[]) {
  if (t <= inputs[0]) return outputs[0];
  if (t >= inputs[inputs.length - 1]) return outputs[outputs.length - 1];
  for (let i = 0; i < inputs.length - 1; i++) {
    if (t >= inputs[i] && t <= inputs[i + 1]) {
      return lerp(inputs[i], inputs[i + 1], outputs[i], outputs[i + 1], t);
    }
  }
  return outputs[outputs.length - 1];
}

const scenes = [
  { peak: 0.0, eyebrow: "THE OPERATING SYSTEM", title: "Every Great Future", highlight: "Begins With One", subtitle: "We don't just track attendance. We orchestrate the entire learning journey.", image: null },
  { peak: 0.25, eyebrow: "6:00 AM · CAMPUS", title: "The Morning", highlight: "Commute", subtitle: "Real-time bus tracking and attendance before they even step inside.", image: "classroom.jpg" },
  { peak: 0.5, eyebrow: "10:30 AM · INTELLIGENCE", title: "AI Personal", highlight: "Tutor", subtitle: "Adapting to every student's unique learning pace.", image: "lab.jpg" },
  { peak: 0.75, eyebrow: "2:00 PM · DISCOVERY", title: "The Digital", highlight: "Library", subtitle: "Explore the cosmos or dive into history from anywhere.", image: "cosmos.jpg" },
  { peak: 1.0, eyebrow: "TOMORROW", title: "The EduVerse", highlight: "Ecosystem", subtitle: "One unified platform for students, parents, and educators.", image: null },
];

const SceneLayer = ({ progress, scene, index }: { progress: any, scene: typeof scenes[0], index: number }) => {
  const { peak, eyebrow, title, highlight, subtitle, image } = scene;
  
  const start = peak - 0.4;
  const mid1 = peak - 0.2;
  const mid2 = peak + 0.05;
  const mid3 = peak + 0.1;
  const end = peak + 0.2;
  const bump = start + 0.15;

  const scaleInputs = [start, mid1, peak, mid3, end];
  const opacityInputs = [start, bump, peak, mid2, mid3];
  const blurInputs = [start, peak, mid3];

  const scale = useTransform(progress, (v: number) => multiLerp(v, scaleInputs, [0.05, 0.3, 1, 3, 5]));
  const opacity = useTransform(progress, (v: number) => multiLerp(v, opacityInputs, [0, 1, 1, 0, 0]));
  const filter = useTransform(progress, (v: number) => `blur(${multiLerp(v, blurInputs, [10, 0, 20])}px)`);

  return (
    <motion.div 
      className="absolute inset-0 flex flex-col items-center justify-center p-4 md:p-8 origin-center w-full h-full pointer-events-none"
      style={{ scale, opacity, filter, zIndex: 100 - index }}
    >
       <div className="relative w-[90vw] h-[70vh] md:w-full md:h-auto md:max-w-6xl md:aspect-video flex flex-col items-center justify-center rounded-[2rem] md:rounded-[3rem]">
         
         {image ? (
           <div className="absolute inset-0 rounded-[2rem] md:rounded-[3rem] overflow-hidden border border-[#8B5CF6]/20 shadow-[0_0_80px_rgba(139,92,246,0.15)] bg-[#050816]/70 backdrop-blur-xl">
             <img src={`/__mockup/images/${image}`} alt={title} className="w-full h-full object-cover opacity-50 mix-blend-screen" />
             <div className="absolute inset-0 bg-gradient-to-t from-[#050816] via-[#050816]/40 to-transparent pointer-events-none" />
           </div>
         ) : (
           <div className="absolute inset-0 rounded-[2rem] md:rounded-[3rem] border border-[#8B5CF6]/10 bg-[#050816]/40 backdrop-blur-xl shadow-[0_0_50px_rgba(139,92,246,0.05)] flex items-center justify-center overflow-hidden">
             <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(139,92,246,0.1)_0%,transparent_70%)]" />
           </div>
         )}

         <div className="relative z-10 text-center max-w-4xl mx-auto flex flex-col items-center p-8 md:p-16 w-full">
            {eyebrow && (
              <span className="tracking-[0.3em] md:tracking-[0.4em] uppercase text-xs md:text-sm font-bold text-[#06B6D4] mb-4 md:mb-6 block drop-shadow-md">
                {eyebrow}
              </span>
            )}
            <h2 className="text-4xl md:text-6xl lg:text-8xl font-black mb-4 md:mb-6 leading-[1.1] tracking-tighter text-white drop-shadow-2xl">
               {title} <br className="hidden md:block" />
               <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#8B5CF6] to-[#06B6D4] pr-2 italic">{highlight}</span>
            </h2>
            {subtitle && (
              <p className="text-lg md:text-2xl text-slate-300 font-light drop-shadow max-w-2xl">
                 {subtitle}
              </p>
            )}
         </div>
         
       </div>
    </motion.div>
  );
}

const ProgressRing = ({ progress }: { progress: any }) => {
  const circumference = 2 * Math.PI * 28;
  const strokeDashoffset = useTransform(progress, [0, 1], [circumference, 0]);
  
  return (
    <div className="absolute bottom-8 right-8 md:bottom-12 md:right-12 z-[250] flex items-center justify-center">
      <svg width="72" height="72" className="-rotate-90 drop-shadow-[0_0_10px_rgba(6,182,212,0.5)]">
        <circle cx="36" cy="36" r="28" stroke="rgba(255,255,255,0.1)" strokeWidth="3" fill="rgba(5,8,22,0.5)" className="backdrop-blur-sm" />
        <motion.circle 
          cx="36" cy="36" r="28" 
          stroke="#06B6D4" 
          strokeWidth="3" 
          fill="none" 
          strokeDasharray={circumference}
          strokeDashoffset={strokeDashoffset}
          strokeLinecap="round"
        />
      </svg>
      <div className="absolute inset-0 flex flex-col items-center justify-center text-[#8B5CF6]">
        <span className="text-[9px] font-black tracking-widest block -mb-1 mt-1">SYS</span>
        <span className="text-[9px] font-black tracking-widest block">RDY</span>
      </div>
    </div>
  );
}

export default function ZoomTunnel() {
  return (
    <ErrorBoundary>
      <ZoomTunnelContent />
    </ErrorBoundary>
  );
}

class ErrorBoundary extends React.Component<{children: React.ReactNode}, {error: Error | null}> {
  state = { error: null };
  static getDerivedStateFromError(error: Error) { return { error }; }
  render() {
    if (this.state.error) return <div style={{color: 'red', padding: 20}}>{this.state.error.message}</div>;
    return this.props.children;
  }
}

function ZoomTunnelContent() {
  const containerRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end end"]
  });

  return (
    <div className="bg-[#050816] text-white font-sans selection:bg-[#8B5CF6]/30">
      {/* Global Grain */}
      <div className="fixed inset-0 pointer-events-none z-[300] opacity-[0.03] mix-blend-screen" style={{ backgroundImage: 'url("data:image/svg+xml,%3Csvg viewBox=%220 0 200 200%22 xmlns=%22http://www.w3.org/2000/svg%22%3E%3Cfilter id=%22noiseFilter%22%3E%3CfeTurbulence type=%22fractalNoise%22 baseFrequency=%220.8%22 numOctaves=%223%22 stitchTiles=%22stitch%22/%3E%3C/filter%3E%3Crect width=%22100%25%22 height=%22100%25%22 filter=%22url(%23noiseFilter)%22/%3E%3C/svg%3E")' }} />

      <div ref={containerRef} className="h-[600vh] relative w-full">
        <div className="sticky top-0 h-screen w-full overflow-hidden flex items-center justify-center">
          
          {/* Ambient Background Glow */}
          <div className="absolute inset-0 z-0 bg-[radial-gradient(circle_at_center,rgba(139,92,246,0.05)_0%,transparent_100%)]" />
          
          {scenes.map((scene, index) => (
            <SceneLayer key={index} scene={scene} index={index} progress={scrollYProgress} />
          ))}
          
          {/* Vignette */}
          <div className="absolute inset-0 pointer-events-none z-[150] bg-[radial-gradient(circle_at_center,transparent_30%,#050816_100%)] opacity-80" />
          
          <ProgressRing progress={scrollYProgress} />
        </div>
      </div>
      
      {/* Closing Section */}
      <div className="relative z-10 py-32 md:py-48 flex flex-col items-center justify-center bg-[#050816] border-t border-white/5 overflow-hidden">
         {/* Decorative background for footer */}
         <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full max-w-4xl h-px bg-gradient-to-r from-transparent via-[#8B5CF6]/50 to-transparent" />
         <div className="absolute top-0 left-1/2 -translate-x-1/2 w-3/4 max-w-2xl h-[200px] bg-[#8B5CF6]/10 blur-[100px] rounded-full pointer-events-none" />
         
         <motion.div 
           initial={{ opacity: 0, y: 20 }}
           whileInView={{ opacity: 1, y: 0 }}
           transition={{ duration: 0.8, ease: "easeOut" }}
           viewport={{ once: true, margin: "-100px" }}
           className="flex flex-col items-center text-center px-4"
         >
           <h2 className="text-4xl md:text-6xl lg:text-7xl font-black mb-8 text-white tracking-tighter">
             Ready to <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#8B5CF6] to-[#06B6D4]">Start the Journey?</span>
           </h2>
           <button className="group relative px-10 py-4 rounded-full bg-white text-[#050816] font-bold tracking-[0.2em] text-sm overflow-hidden transition-all hover:scale-105 hover:shadow-[0_0_40px_rgba(6,182,212,0.4)] pointer-events-auto cursor-pointer">
              <span className="relative z-10">ENTER EDUVERSE</span>
              <div className="absolute inset-0 bg-gradient-to-r from-[#06B6D4] to-[#8B5CF6] opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
              <span className="absolute inset-0 flex items-center justify-center text-white opacity-0 group-hover:opacity-100 transition-opacity duration-300 z-20 font-bold tracking-[0.2em] text-sm">
                ENTER EDUVERSE
              </span>
           </button>
         </motion.div>
      </div>
    </div>
  );
}
