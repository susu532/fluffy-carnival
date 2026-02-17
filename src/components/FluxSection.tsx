import React, { useRef, useLayoutEffect } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

const FluxSection: React.FC = () => {
  const containerRef = useRef<HTMLDivElement>(null);
  const gridRef = useRef<HTMLDivElement>(null);
  const textRef = useRef<HTMLHeadingElement>(null);
  const charsRef = useRef<(HTMLSpanElement | null)[]>([]);

  // Clear refs on each render to avoid duplicates
  charsRef.current = [];

  const addToCharsRef = (el: HTMLSpanElement | null) => {
    if (el && !charsRef.current.includes(el)) {
      charsRef.current.push(el);
    }
  };

  useLayoutEffect(() => {
    const ctx = gsap.context(() => {
      
      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: containerRef.current,
          start: "top top",
          end: "+=200%", // 3 screens worth of scroll
          pin: true,
          scrub: 1,
        }
      });

      // 1. Grid Distortion & Rotation
      tl.to(gridRef.current, {
        scale: 2,
        rotation: 45,
        opacity: 0.5,
        duration: 2,
        ease: "power2.inOut",
      }, 0);

      // 2. Text Oscillation (Wave Effect)
      // We animate the 'y' of each char based on a sine wave function of the scroll progress
      // Since GSAP timelines are linear, we can simulate the wave by animating specific properties
      
      charsRef.current.forEach((char, i) => {
        // Create a chaotic wave
        tl.to(char, {
          y: (Math.sin(i * 0.5) * 200) - 100, // Amplitude changes
          rotation: (Math.random() - 0.5) * 90,
          color: i % 2 === 0 ? '#000000' : '#ffffff', // Shift colors
          duration: 2,
          ease: "sine.inOut",
        }, 0);
      });

      // 3. Scale Text Up massively
      tl.to(textRef.current, {
        scale: 5,
        duration: 2,
        ease: "power3.in",
      }, 0);

      // 4. Background Color Transition (White -> Red -> Black)
      tl.to(containerRef.current, {
        backgroundColor: "#DC2626", // Red-600
        duration: 0.5,
      }, 0.5);

      tl.to(containerRef.current, {
        backgroundColor: "#000000", // Black
        duration: 0.5,
      }, 1.5);

      // 5. Grid Color Transition
      tl.to(".flux-grid-line", {
        borderColor: "#ffffff",
        opacity: 0.2,
        duration: 0.5
      }, 0.5);

    }, containerRef);

    return () => ctx.revert();
  }, []);

  const text = "CONSTANT FLUX";

  return (
    <div ref={containerRef} className="relative w-full h-screen bg-white overflow-hidden flex items-center justify-center z-10">
      
      {/* Grid Background */}
      <div 
        ref={gridRef}
        className="absolute inset-[-50%] w-[200%] h-[200%] flex flex-wrap pointer-events-none opacity-20"
        style={{ transformOrigin: "center center" }}
      >
         {/* Vertical Lines */}
         {Array.from({ length: 20 }).map((_, i) => (
           <div key={`v-${i}`} className="flux-grid-line absolute h-full w-[1px] bg-red-600" style={{ left: `${i * 5}%` }}></div>
         ))}
         {/* Horizontal Lines */}
         {Array.from({ length: 20 }).map((_, i) => (
           <div key={`h-${i}`} className="flux-grid-line absolute w-full h-[1px] bg-red-600" style={{ top: `${i * 5}%` }}></div>
         ))}
      </div>

      {/* Main Text */}
      <div className="relative z-20 overflow-hidden mix-blend-exclusion">
        <h2 ref={textRef} className="font-anton text-[12vw] leading-none text-black flex whitespace-nowrap">
          {text.split("").map((char, i) => (
            <span 
              key={i} 
              ref={addToCharsRef}
              className="inline-block origin-center"
            >
              {char === " " ? "\u00A0" : char}
            </span>
          ))}
        </h2>
      </div>

      {/* Footer / Caption */}
      <div className="absolute bottom-10 w-full text-center mix-blend-difference z-30">
          <p className="font-anton text-white text-xl tracking-[1em] uppercase">Adapt or Perish</p>
      </div>

    </div>
  );
};

export default FluxSection;
