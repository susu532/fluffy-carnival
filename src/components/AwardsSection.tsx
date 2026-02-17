import React, { useRef, useLayoutEffect } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

const awards = [
  { year: "2024", name: "AWWWARDS", label: "SITE OF THE DAY" },
  { year: "2024", name: "FWA", label: "FWA OF THE DAY" },
  { year: "2023", name: "CSSDA", label: "UI OF THE YEAR" },
  { year: "2023", name: "CLIO", label: "GRAND PRIX" },
  { year: "2023", name: "D&AD", label: "YELLOW PENCIL" },
  { year: "2022", name: "CANNES", label: "GOLD LION" },
  { year: "2022", name: "ONE SHOW", label: "BEST IN SHOW" },
  { year: "2021", name: "WEBBY", label: "PEOPLE'S VOICE" },
];

const AwardsSection: React.FC = () => {
  const containerRef = useRef<HTMLDivElement>(null);
  const listRef = useRef<HTMLDivElement>(null);
  const rowRefs = useRef<(HTMLDivElement | null)[]>([]);

  const addToRowRefs = (el: HTMLDivElement | null) => {
    if (el && !rowRefs.current.includes(el)) {
      rowRefs.current.push(el);
    }
  };

  useLayoutEffect(() => {
    const ctx = gsap.context(() => {
      
      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: containerRef.current,
          start: "top top",
          end: "+=200%",
          pin: true,
          scrub: 1,
        }
      });

      // 1. Background Shift (Black to Red tint?)
      // Keeping it black mainly for contrast, but maybe a flash of red.

      // 2. Animate the list scrolling upwards with 3D rotation
      // This simulates a "Drum" or "Slot Machine"
      tl.to(listRef.current, {
        y: -1 * (listRef.current?.offsetHeight || 0) + window.innerHeight,
        ease: "none",
        duration: 10,
      });

      // 3. Row Individual Animations
      rowRefs.current.forEach((row, i) => {
        // Skew and Rotate based on scroll position relative to viewport?
        // Actually, just chaotic constant movement
        
        const rotationDirection = i % 2 === 0 ? 1 : -1;

        gsap.to(row, {
          skewX: (Math.random() * 20 - 10) * rotationDirection,
          scaleX: 1 + Math.random() * 0.2,
          scrollTrigger: {
            trigger: row,
            start: "top bottom",
            end: "bottom top",
            scrub: 0.5,
          }
        });

        // Glitch Effect (Random Opacity Flickers)
        gsap.to(row, {
          opacity: 0.5,
          duration: 0.1,
          repeat: -1,
          yoyo: true,
          repeatDelay: Math.random() * 2,
          ease: "steps(1)"
        });
      });

      // 4. Background Year Numbers Parallax
      gsap.to(".bg-year", {
        yPercent: 50,
        scrollTrigger: {
          trigger: containerRef.current,
          scrub: 0.5,
        }
      });

    }, containerRef);

    return () => ctx.revert();
  }, []);

  return (
    <div ref={containerRef} className="relative w-full h-screen bg-black text-white overflow-hidden flex flex-col items-center justify-center z-10">
      
      {/* Background Elements */}
      <div className="absolute inset-0 opacity-20 pointer-events-none">
         <h1 className="bg-year absolute top-[-10%] left-[-5%] font-anton text-[40vw] text-red-900 leading-none select-none mix-blend-screen">
           HALL
         </h1>
         <h1 className="bg-year absolute bottom-[-10%] right-[-5%] font-anton text-[40vw] text-red-900 leading-none select-none mix-blend-screen">
           FAME
         </h1>
      </div>

      {/* Title Header */}
      <div className="absolute top-10 left-10 z-20 mix-blend-difference">
         <h3 className="font-anton text-red-500 text-2xl tracking-widest border-b-2 border-white pb-1">RECOGNITION</h3>
      </div>

      {/* Main Awards List Container */}
      <div className="relative w-full h-[80vh] overflow-hidden flex items-center justify-center perspective-[1000px]">
        <div ref={listRef} className="flex flex-col items-center gap-10 transform-style-3d">
          {awards.map((award, i) => (
            <div 
              key={i} 
              ref={addToRowRefs}
              className="flex flex-col md:flex-row items-center justify-center gap-4 md:gap-20 w-[90vw] py-10 border-t border-red-900/50 group hover:bg-red-900/10 transition-colors duration-300"
              style={{ transform: `rotateX(${Math.random() * 20 - 10}deg)` }}
            >
              {/* Year */}
              <span className="font-anton text-[5vw] text-red-600 opacity-50">{award.year}</span>
              
              {/* Name */}
              <h2 className="font-anton text-[10vw] leading-none group-hover:text-red-500 transition-colors duration-300">
                {award.name}
              </h2>
              
              {/* Label */}
              <span className="font-anton text-[2vw] border px-4 py-1 rounded-full border-white/30 text-white/50 group-hover:border-red-500 group-hover:text-red-500 transition-all duration-300">
                {award.label}
              </span>

              {/* Random Line */}
              <div className={`w-[20vw] h-[2px] bg-red-600 ${i % 2 === 0 ? 'rotate-3' : '-rotate-3'} opacity-0 group-hover:opacity-100 transition-opacity duration-300`}></div>
            </div>
          ))}
          {/* Duplicate for loop illusion if needed, but simple scroll is fine for now */}
        </div>
      </div>

      {/* Glitch Overlay */}
      <div className="absolute inset-0 bg-noise opacity-10 pointer-events-none mix-blend-overlay"></div>

    </div>
  );
};

export default AwardsSection;
