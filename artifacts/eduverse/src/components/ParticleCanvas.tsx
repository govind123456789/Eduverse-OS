import { useEffect, useRef } from 'react';

interface Props { 
  count?: number; 
  color?: string; 
  color2?: string; 
  speed?: number; 
  size?: number; 
  className?: string; 
}

export default function ParticleCanvas({ 
  count=800, 
  color="#8B5CF6", 
  color2="#06B6D4", 
  speed=0.3, 
  size=1.5, 
  className="" 
}: Props) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  
  useEffect(() => {
    const canvas = canvasRef.current!;
    const ctx = canvas.getContext('2d')!;
    let raf: number;
    
    const resize = () => { 
      canvas.width = canvas.offsetWidth; 
      canvas.height = canvas.offsetHeight; 
    };
    
    resize();
    window.addEventListener('resize', resize);
    
    const particles = Array.from({ length: count }, () => ({
      x: Math.random() * canvas.width, 
      y: Math.random() * canvas.height,
      vx: (Math.random()-0.5)*speed, 
      vy: (Math.random()-0.5)*speed,
      r: Math.random()*size+0.5, 
      opacity: Math.random()*0.6+0.2,
      t: Math.random()*Math.PI*2
    }));
    
    const draw = () => {
      ctx.clearRect(0,0,canvas.width,canvas.height);
      particles.forEach(p => {
        p.t += 0.01; 
        p.x += p.vx; 
        p.y += p.vy;
        
        if(p.x<0) p.x=canvas.width; 
        if(p.x>canvas.width) p.x=0;
        if(p.y<0) p.y=canvas.height; 
        if(p.y>canvas.height) p.y=0;
        
        const op = p.opacity*(0.6+Math.sin(p.t)*0.4);
        const t2 = (p.x/canvas.width);
        const hex = t2 < 0.5 ? color : color2;
        
        ctx.beginPath(); 
        ctx.arc(p.x,p.y,p.r,0,Math.PI*2);
        ctx.fillStyle = hex + Math.round(op*255).toString(16).padStart(2,'0');
        ctx.fill();
      });
      raf = requestAnimationFrame(draw);
    };
    
    draw();
    
    return () => { 
      cancelAnimationFrame(raf); 
      window.removeEventListener('resize', resize); 
    };
  }, [count, color, color2, speed, size]);
  
  return <canvas ref={canvasRef} className={`absolute inset-0 w-full h-full pointer-events-none ${className}`} />;
}
