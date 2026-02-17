import React, { useRef, useLayoutEffect } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

const DualitySection: React.FC = () => {
  const containerRef = useRef<HTMLDivElement>(null);
  const leftColRef = useRef<HTMLDivElement>(null);
  const rightColRef = useRef<HTMLDivElement>(null);
  const centerTextRef = useRef<HTMLHeadingElement>(null);

  useLayoutEffect(() => {
    const ctx = gsap.context(() => {
      
      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: containerRef.current,
          start: "top top",
          end: "+=200%", // Longer scroll distance for the effect
          pin: true,
          scrub: 1,
        }
      });

      // Left Column scrolls DOWN
      tl.to(leftColRef.current, {
        yPercent: 10, 
        ease: "none",
      }, 0);

      // Right Column scrolls UP
      tl.to(rightColRef.current, {
        yPercent: -50,
        ease: "none",
      }, 0);

      // Center Text Interaction (Scale/Rotate/Blend)
      tl.to(centerTextRef.current, {
        scale: 1.5,
        rotation: 180,
        opacity: 1,
        mixBlendMode: 'difference',
        color: '#fff',
        duration: 1,
        ease: "power2.inOut"
      }, 0);

      // Add some chaotic movement to right column text elements
      const chaoticElements = document.querySelectorAll('.chaos-text');
      chaoticElements.forEach((el) => {
        gsap.to(el, {
          x: (Math.random() - 0.5) * 50,
          rotation: (Math.random() - 0.5) * 20,
          scrollTrigger: {
            trigger: containerRef.current,
            start: "top top",
            end: "bottom bottom",
            scrub: 2,
          }
        });
      });

    }, containerRef);

    return () => ctx.revert();
  }, []);

  return (
    <div ref={containerRef} className="relative w-full h-screen overflow-hidden flex">
      
      {/* LEFT COLUMN: ORDER (White) */}
      <div className="w-1/2 h-full bg-white relative overflow-hidden flex flex-col items-center border-r border-black/10 z-10">
         <div ref={leftColRef} className="flex flex-col items-center pt-[10vh] gap-[15vh]">
            <h2 className="font-anton text-[8vw] text-black tracking-widest opacity-20">ORDER</h2>
            <h2 className="font-anton text-[8vw] text-black tracking-widest">LOGIC</h2>
            <h2 className="font-anton text-[8vw] text-black tracking-widest opacity-40">SYSTEM</h2>
            <h2 className="font-anton text-[8vw] text-black tracking-widest">CONTROL</h2>
            <h2 className="font-anton text-[8vw] text-black tracking-widest opacity-30">FORM</h2>
            <h2 className="font-anton text-[8vw] text-black tracking-widest">STRUCTURE</h2>
            <h2 className="font-anton text-[8vw] text-black tracking-widest opacity-20">ALIGN</h2>
         </div>
      </div>

      {/* RIGHT COLUMN: CHAOS (Red) */}
      <div className="w-1/2 h-full bg-red-600 relative overflow-hidden flex flex-col items-center z-10">
         <div ref={rightColRef} className="flex flex-col items-center pt-[50vh] gap-[10vh]">
            <h2 className="chaos-text font-anton text-[8vw] text-white mix-blend-overlay tracking-tighter opacity-80" style={{ transform: 'rotate(5deg)' }}>CHAOS</h2>
            <h2 className="chaos-text font-anton text-[8vw] text-black mix-blend-multiply tracking-tighter" style={{ transform: 'rotate(-5deg)' }}>ENTROPY</h2>
            <h2 className="chaos-text font-anton text-[8vw] text-white mix-blend-overlay tracking-tighter opacity-60" style={{ transform: 'skewX(10deg)' }}>MAGIC</h2>
            <h2 className="chaos-text font-anton text-[8vw] text-black mix-blend-multiply tracking-tighter" style={{ transform: 'rotate(10deg)' }}>FLOW</h2>
            <h2 className="chaos-text font-anton text-[8vw] text-white mix-blend-overlay tracking-tighter opacity-90" style={{ transform: 'scale(1.2)' }}>WILD</h2>
            <h2 className="chaos-text font-anton text-[8vw] text-black mix-blend-multiply tracking-tighter" style={{ transform: 'rotate(-15deg)' }}>NOISE</h2>
            <h2 className="chaos-text font-anton text-[8vw] text-white mix-blend-overlay tracking-tighter opacity-50" style={{ transform: 'skewY(5deg)' }}>FLUX</h2>
         </div>
      </div>

      {/* CENTER OVERLAY */}
      <div className="absolute inset-0 pointer-events-none z-20 flex items-center justify-center">
         <h1 
           ref={centerTextRef}
           className="font-anton text-[25vw] leading-none text-transparent mix-blend-exclusion opacity-50"
           style={{ WebkitTextStroke: '4px white' }}
         >
           VS
         </h1>
      </div>

      {/* Vertical Line */}
      <div className="absolute left-1/2 top-0 w-[2px] h-full bg-black z-30 mix-blend-overlay"></div>

    </div>
  );
};

export default DualitySection;
