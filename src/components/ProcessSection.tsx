import React, { useRef, useLayoutEffect } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

const SLICE_COUNT = 10;

const ProcessSection: React.FC = () => {
  const containerRef = useRef<HTMLDivElement>(null);
  const oddSlicesRef = useRef<(HTMLDivElement | null)[]>([]);
  const evenSlicesRef = useRef<(HTMLDivElement | null)[]>([]);

  const addToOddSlices = (el: HTMLDivElement | null) => {
    if (el && !oddSlicesRef.current.includes(el)) {
      oddSlicesRef.current.push(el);
    }
  };

  // Clear refs on each render
  oddSlicesRef.current = [];
  evenSlicesRef.current = [];

  const addToEvenSlices = (el: HTMLDivElement | null) => {
    if (el && !evenSlicesRef.current.includes(el)) {
      evenSlicesRef.current.push(el);
    }
  };

  useLayoutEffect(() => {
    const ctx = gsap.context(() => {
      
      // Animate Odd Slices Left
      gsap.to(oddSlicesRef.current, {
        xPercent: -10,
        scrollTrigger: {
          trigger: containerRef.current,
          start: "top bottom",
          end: "bottom top",
          scrub: 1,
        },
        ease: "none"
      });

      // Animate Even Slices Right
      gsap.to(evenSlicesRef.current, {
        xPercent: 10,
        scrollTrigger: {
          trigger: containerRef.current,
          start: "top bottom",
          end: "bottom top",
          scrub: 1,
        },
        ease: "none"
      });

      // Background Circle Parallax
      gsap.to(".bg-circle-process", {
        yPercent: 30,
        scrollTrigger: {
          trigger: containerRef.current,
          start: "top bottom",
          end: "bottom top",
          scrub: 0.5,
        }
      });

    }, containerRef);

    return () => ctx.revert();
  }, []);

  return (
    <div ref={containerRef} className="relative w-full h-screen bg-white overflow-hidden flex flex-col items-center justify-center">
      
      {/* Background Elements */}
      <div className="bg-circle-process absolute top-1/4 left-1/4 w-[50vw] h-[50vw] bg-red-100 rounded-full mix-blend-multiply blur-3xl opacity-50 pointer-events-none" />

      <div className="relative w-full h-[60vh] flex flex-col justify-center">
        {Array.from({ length: SLICE_COUNT }).map((_, i) => {
          const heightPercent = 100 / SLICE_COUNT;
          const isOdd = i % 2 !== 0;

          return (
            <div 
              key={i}
              ref={isOdd ? addToOddSlices : addToEvenSlices}
              className="relative w-full overflow-hidden"
              style={{ height: `${heightPercent}%` }}
            >
              {/* Content Wrapper - Positioned negatively to show correct slice */}
              <div 
                className="absolute w-full h-[60vh] flex items-center justify-center"
                style={{ top: `-${i * 100}%` }}
              >
                <div className="relative flex flex-col items-center">
                   {/* Main Text */}
                   <h2 className="font-anton text-[20vw] leading-none text-black mix-blend-exclusion tracking-tighter">
                     DECONSTRUCT
                   </h2>
                   
                   {/* Sub Text */}
                   <h3 className="font-anton text-[5vw] text-red-600 absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 opacity-50 mix-blend-multiply z-10">
                     THE PROCESS
                   </h3>

                    {/* Decorative Lines */}
                    <div className="absolute top-0 left-[-20vw] w-[140vw] h-[2px] bg-red-500 rotate-12 opacity-30"></div>
                    <div className="absolute bottom-0 right-[-20vw] w-[140vw] h-[2px] bg-black -rotate-12 opacity-20"></div>
                </div>
              </div>
            </div>
          );
        })}
      </div>

      {/* Footer Info for this section */}
      <div className="absolute bottom-10 left-10 flex gap-4 font-anton text-black text-xl z-20">
         <span>STEP 05</span>
         <span className="text-red-600">///</span>
         <span>SHREDDING THE NORM</span>
      </div>

    </div>
  );
};

export default ProcessSection;
