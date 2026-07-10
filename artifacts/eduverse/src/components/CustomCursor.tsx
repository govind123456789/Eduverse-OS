import { useEffect, useRef, useState } from 'react';

export default function CustomCursor() {
  const dotRef = useRef<HTMLDivElement>(null);
  const ringRef = useRef<HTMLDivElement>(null);
  const [isTouch, setIsTouch] = useState(false);

  useEffect(() => {
    if (window.matchMedia('(pointer: coarse)').matches) {
      setIsTouch(true);
      return;
    }

    let rafId: number, mx=0, my=0, rx=0, ry=0;
    
    const onMove = (e: MouseEvent) => { 
      mx = e.clientX; 
      my = e.clientY; 
      if (dotRef.current) {
        dotRef.current.style.left = mx + 'px'; 
        dotRef.current.style.top = my + 'px'; 
      }
    };
    
    const loop = () => { 
      rx += (mx - rx) * 0.12; 
      ry += (my - ry) * 0.12; 
      if (ringRef.current) {
        ringRef.current.style.left = rx + 'px'; 
        ringRef.current.style.top = ry + 'px'; 
      }
      rafId = requestAnimationFrame(loop); 
    };
    
    window.addEventListener('mousemove', onMove);
    rafId = requestAnimationFrame(loop);
    
    // Check elements being hovered
    const handleMouseOver = (e: MouseEvent) => {
      const target = e.target as HTMLElement;
      if (
        target.tagName.toLowerCase() === 'button' || 
        target.tagName.toLowerCase() === 'a' ||
        target.closest('button') || 
        target.closest('a')
      ) {
        dotRef.current?.classList.add('scale-150');
        ringRef.current?.classList.add('scale-150', 'border-cyan-500');
        ringRef.current?.classList.remove('border-violet-500');
      } else {
        dotRef.current?.classList.remove('scale-150');
        ringRef.current?.classList.remove('scale-150', 'border-cyan-500');
        ringRef.current?.classList.add('border-violet-500');
      }
    };
    
    window.addEventListener('mouseover', handleMouseOver);
    
    return () => { 
      cancelAnimationFrame(rafId); 
      window.removeEventListener('mousemove', onMove); 
      window.removeEventListener('mouseover', handleMouseOver);
    };
  }, []);

  if (isTouch) return null;

  return (
    <>
      <div 
        ref={dotRef} 
        className="fixed top-0 left-0 w-2 h-2 bg-violet-500 rounded-full pointer-events-none z-[9999] -translate-x-1/2 -translate-y-1/2 transition-transform duration-150 ease-out"
      />
      <div 
        ref={ringRef} 
        className="fixed top-0 left-0 w-8 h-8 border border-violet-500 rounded-full pointer-events-none z-[9999] -translate-x-1/2 -translate-y-1/2 transition-transform duration-150 ease-out"
      />
    </>
  );
}
