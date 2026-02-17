import React, { useRef, useLayoutEffect } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

const rings = [
  { text: "INNOVATION  INNOVATION  INNOVATION", scale: 0.2, speed: 1 },
  { text: "DISRUPTION  DISRUPTION  DISRUPTION", scale: 0.5, speed: -1.5 },
  { text: "EVOLUTION  EVOLUTION  EVOLUTION", scale: 1.0, speed: 2 },
  { text: "OBSESSION  OBSESSION  OBSESSION", scale: 2.0, speed: -2.5 },
  { text: "EXECUTION  EXECUTION  EXECUTION", scale: 4.0, speed: 3 },
];

const TunnelSection: React.FC = () => {
  const containerRef = useRef<HTMLDivElement>(null);
  const ringRefs = useRef<(HTMLDivElement | null)[]>([]);
  const whiteOverlayRef = useRef<HTMLDivElement>(null);

  // Clear refs on each render
  ringRefs.current = [];

  const addToRingRefs = (el: HTMLDivElement | null) => {
    if (el && !ringRefs.current.includes(el)) {
      ringRefs.current.push(el);
    }
  };

  useLayoutEffect(() => {
    const ctx = gsap.context(() => {
      
      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: containerRef.current,
          start: "top top",
          end: "+=200%", // Long scroll
          pin: true,
          scrub: 1,
        }
      });

      // Animate Rings
      ringRefs.current.forEach((ring, i) => {
        const ringData = rings[i];
        
        // Scale Up massively to create tunnel effect
        tl.fromTo(ring, 
          {
            scale: ringData.scale,
            rotation: 0,
            opacity: 1 - (i * 0.1), // Inner rings more opaque
          },
          {
            scale: 20, // Huge scale
            opacity: 0, // Fade out as it passes camera
            rotation: ringData.speed * 90, // Spin
            duration: 10,
            ease: "power2.in",
          }, 
        0);
      });

      // Fade in White Overlay at the end to transition to Contact Section (White)
      tl.to(whiteOverlayRef.current, {
        opacity: 1,
        duration: 2,
        ease: "power1.in",
      }, 8); // Start towards the end of the timeline

    }, containerRef);

    return () => ctx.revert();
  }, []);

  return (
    <div ref={containerRef} className="relative w-full h-screen bg-black overflow-hidden flex items-center justify-center z-20">
      
      {/* Tunnel Rings */}
      <div className="relative w-full h-full flex items-center justify-center perspective-[1000px]">
        {rings.map((ring, i) => (
          <div 
            key={i}
            ref={addToRingRefs}
            className="absolute flex items-center justify-center pointer-events-none origin-center"
            style={{ 
              transform: `scale(${ring.scale})`,
              zIndex: rings.length - i, 
            }}
          >
             <svg viewBox="0 0 500 500" className="w-[80vw] h-[80vw] animate-spin-slow" style={{ animationDuration: `${20 / Math.abs(ring.speed)}s`, animationDirection: ring.speed > 0 ? 'normal' : 'reverse' }}>
                <defs>
                  <path id={`circlePath-${i}`} d="M 250, 250 m -200, 0 a 200,200 0 1,1 400,0 a 200,200 0 1,1 -400,0" />
                </defs>
                <text className="font-anton text-[40px] fill-transparent stroke-white" style={{ strokeWidth: '2px', letterSpacing: '10px' }}>
                  <textPath href={`#circlePath-${i}`} startOffset="0%">
                    {ring.text} {ring.text}
                  </textPath>
                </text>
             </svg>
          </div>
        ))}
      </div>

      {/* Center Void / Light */}
      <div className="absolute w-[5vw] h-[5vw] bg-white rounded-full blur-[50px] animate-pulse"></div>

      {/* Final White Overlay for Transition */}
      <div 
        ref={whiteOverlayRef}
        className="absolute inset-0 bg-white opacity-0 pointer-events-none z-50"
      ></div>

    </div>
  );
};

export default TunnelSection;
