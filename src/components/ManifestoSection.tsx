import React, { useRef, useLayoutEffect } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

const ManifestoSection: React.FC = () => {
  const containerRef = useRef<HTMLDivElement>(null);
  const textRefs = useRef<(HTMLHeadingElement | null)[]>([]);
  const lineRefs = useRef<(HTMLDivElement | null)[]>([]);

  const addToTextRefs = (el: HTMLHeadingElement | null) => {
    if (el && !textRefs.current.includes(el)) {
      textRefs.current.push(el);
    }
  };

  const addToLineRefs = (el: HTMLDivElement | null) => {
    if (el && !lineRefs.current.includes(el)) {
      lineRefs.current.push(el);
    }
  };

  useLayoutEffect(() => {
    const ctx = gsap.context(() => {
      
      // Parallax and Reveal Animations on Scroll
      textRefs.current.forEach((text, i) => {
        const speed = (i + 1) * 0.5;
        
        gsap.fromTo(text, 
          {
            x: i % 2 === 0 ? -100 : 100,
            opacity: 0,
            rotate: i % 2 === 0 ? -10 : 10,
          },
          {
            scrollTrigger: {
              trigger: text,
              start: "top bottom",
              end: "bottom center",
              scrub: 1,
            },
            x: 0,
            opacity: 1,
            rotate: 0,
            ease: "power2.out"
          }
        );

        // Continuous chaotic movement triggered by scroll position
        gsap.to(text, {
          scrollTrigger: {
            trigger: containerRef.current,
            start: "top bottom",
            end: "bottom top",
            scrub: speed,
          },
          y: -100 * speed, // Parallax effect
          skewX: i % 2 === 0 ? 10 : -10,
        });
      });

      // Line animations
      lineRefs.current.forEach((line, i) => {
        gsap.fromTo(line,
          { scaleX: 0, transformOrigin: i % 2 === 0 ? "left" : "right" },
          {
            scrollTrigger: {
              trigger: line,
              start: "top 90%",
              end: "bottom 70%",
              scrub: 1,
            },
            scaleX: 1,
            ease: "power2.inOut"
          }
        );
      });

      // Background chaos
      gsap.to(".bg-chaos", {
        scrollTrigger: {
          trigger: containerRef.current,
          start: "top bottom",
          end: "bottom top",
          scrub: 0.5,
        },
        rotation: 45,
        scale: 1.2,
      });

      // Marquee animation
      gsap.to(".marquee-text", {
        scrollTrigger: {
          trigger: containerRef.current,
          start: "top bottom",
          end: "bottom top",
          scrub: 1,
        },
        xPercent: -20,
        ease: "none",
      });

    }, containerRef);

    return () => ctx.revert();
  }, []);

  return (
    <div 
      ref={containerRef} 
      className="relative w-full min-h-[150vh] bg-white overflow-hidden flex flex-col items-center justify-center py-20"
    >
      {/* Background Elements */}
      <div className="bg-chaos absolute top-1/4 -left-20 w-[60vw] h-[60vw] border-[2px] border-red-500/20 rounded-full mix-blend-multiply pointer-events-none" />
      <div className="bg-chaos absolute bottom-1/4 -right-20 w-[50vw] h-[50vw] bg-red-500/5 rotate-12 pointer-events-none" />

      {/* Decorative Lines */}
      <div ref={addToLineRefs} className="w-[80vw] h-2 bg-red-600 mb-10 skew-x-12" />

      <div className="relative w-full max-w-[90vw]">
        {/* TEXT 1: REDEFINING */}
        <h2 
          ref={addToTextRefs}
          className="font-anton text-[15vw] leading-[0.85] text-red-600 mix-blend-multiply ml-[5vw]"
          style={{ transform: 'rotate(-2deg)' }}
        >
          REDEFINING
        </h2>

        {/* TEXT 2: THE NORM */}
        <h2 
          ref={addToTextRefs}
          className="font-anton text-[15vw] leading-[0.85] text-transparent text-right mr-[5vw] z-10 relative"
          style={{ WebkitTextStroke: '3px red', transform: 'rotate(2deg) skewX(-10deg)' }}
        >
          THE NORM
        </h2>

        {/* TEXT 3: THROUGH */}
        <h2 
          ref={addToTextRefs}
          className="font-anton text-[18vw] leading-[0.8] text-red-600 mix-blend-overlay text-center absolute top-[30%] left-1/2 -translate-x-1/2 z-0 opacity-40 blur-sm"
        >
          THROUGH
        </h2>

        {/* Decorative Line Middle */}
        <div ref={addToLineRefs} className="w-full h-1 bg-red-400 my-20 skew-y-3" />

        {/* TEXT 4: PURE */}
        <h2 
          ref={addToTextRefs}
          className="font-anton text-[20vw] leading-[0.8] text-red-700 mix-blend-difference ml-[10vw] z-20"
          style={{ transform: 'rotate(5deg)' }}
        >
          PURE
        </h2>

        {/* TEXT 5: CHAOS */}
        <h2 
          ref={addToTextRefs}
          className="font-anton text-[25vw] leading-[0.7] text-white mix-blend-exclusion text-right mr-[2vw]"
          style={{ WebkitTextStroke: '4px red', transform: 'rotate(-5deg) skewY(5deg)' }}
        >
          CHAOS
        </h2>
      </div>

      {/* Decorative Lines Bottom */}
      <div ref={addToLineRefs} className="w-[60vw] h-4 bg-red-600 mt-20 self-start ml-20 -rotate-2" />

      {/* Marquee Effect */}
      <div className="absolute bottom-10 left-0 w-full overflow-hidden pointer-events-none mix-blend-difference z-0">
        <div className="marquee-text whitespace-nowrap text-[10vw] font-anton text-red-500 opacity-20">
          AWARD WINNING DESIGN — RED CHAOS — DIGITAL REVOLUTION — PURE CREATIVITY — AWARD WINNING DESIGN — RED CHAOS —
        </div>
      </div>
    </div>
  );
};

export default ManifestoSection;
