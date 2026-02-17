import React, { useRef, useLayoutEffect } from 'react';
import gsap from 'gsap';

const HeroSection: React.FC = () => {
  const containerRef = useRef<HTMLDivElement>(null);
  
  // Refs for animated elements
  const textRefs = useRef<(HTMLHeadingElement | null)[]>([]);
  const shapesRef = useRef<(HTMLDivElement | null)[]>([]);

  const addToTextRefs = (el: HTMLHeadingElement | null) => {
    if (el && !textRefs.current.includes(el)) {
      textRefs.current.push(el);
    }
  };

  const addToShapesRefs = (el: HTMLDivElement | null) => {
    if (el && !shapesRef.current.includes(el)) {
      shapesRef.current.push(el);
    }
  };

  useLayoutEffect(() => {
    const ctx = gsap.context(() => {
      const tl = gsap.timeline();

      // Animate Texts with staggered chaotic entrance
      tl.fromTo(textRefs.current, 
        {
          y: 100,
          opacity: 0,
          skewY: 10,
          scale: 0.8,
        },
        {
          y: 0,
          opacity: 1,
          skewY: (index) => index % 2 === 0 ? -5 : 5,
          scale: 1,
          duration: 1.5,
          stagger: 0.1,
          ease: "power4.out",
        }
      );

      // Continuous floating and skewing for texts
      textRefs.current.forEach((text) => {
        gsap.to(text, {
          y: Math.random() * 20 - 10,
          x: Math.random() * 20 - 10,
          rotation: Math.random() * 5 - 2.5,
          duration: 2 + Math.random() * 2,
          repeat: -1,
          yoyo: true,
          ease: "sine.inOut",
          delay: Math.random()
        });
      });

      // Animate background shapes
      shapesRef.current.forEach((shape) => {
        gsap.to(shape, {
          x: Math.random() * 100 - 50,
          y: Math.random() * 100 - 50,
          rotation: Math.random() * 360,
          duration: 10 + Math.random() * 10,
          repeat: -1,
          yoyo: true,
          ease: "none"
        });
      });

      // Parallax effect on mouse move
      const onMouseMove = (e: MouseEvent) => {
        const { clientX, clientY } = e;
        const x = (clientX / window.innerWidth - 0.5) * 2;
        const y = (clientY / window.innerHeight - 0.5) * 2;

        textRefs.current.forEach((text, i) => {
          const depth = (i + 1) * 20;
          gsap.to(text, {
            x: x * depth,
            y: y * depth,
            duration: 1,
            ease: "power2.out",
            overwrite: "auto"
          });
        });
      };

      window.addEventListener('mousemove', onMouseMove);

      return () => {
        window.removeEventListener('mousemove', onMouseMove);
      };

    }, containerRef);

    return () => ctx.revert();
  }, []);

  return (
    <div 
      ref={containerRef} 
      className="relative w-full h-screen bg-white overflow-hidden flex items-center justify-center"
    >
      {/* Background Shapes */}
      <div ref={addToShapesRefs} className="absolute top-[10%] left-[10%] w-[40vw] h-[40vw] bg-red-500 rounded-full mix-blend-multiply filter blur-[100px] opacity-20"></div>
      <div ref={addToShapesRefs} className="absolute bottom-[10%] right-[10%] w-[30vw] h-[30vw] bg-red-600 rounded-full mix-blend-multiply filter blur-[80px] opacity-20"></div>
      <div ref={addToShapesRefs} className="absolute top-[40%] left-[60%] w-[20vw] h-[20vw] bg-red-400 rounded-full mix-blend-multiply filter blur-[60px] opacity-20"></div>

      {/* Main Content Container - Full Width/Height */}
      <div className="relative w-full h-full">
        
        {/* HUGE TEXT 1 - Top Left - "CREATIVE" */}
        <h1 
          ref={addToTextRefs}
          className="font-anton absolute top-[-5%] left-[-2%] text-[18vw] leading-none text-red-600 mix-blend-multiply select-none z-10"
          style={{ transform: 'rotate(-5deg)' }}
        >
          CREATIVE
        </h1>

        {/* HUGE TEXT 2 - Right Side Vertical - "CHAOS" */}
        <h1 
          ref={addToTextRefs}
          className="font-anton absolute top-[10%] right-[-5%] text-[18vw] leading-none text-transparent bg-clip-text bg-gradient-to-b from-red-600 to-red-800 mix-blend-difference select-none z-20"
          style={{ writingMode: 'vertical-rl', transform: 'rotate(5deg)' }}
        >
          CHAOS
        </h1>

        {/* HUGE TEXT 3 - Center - "AWARD" */}
        <h1 
          ref={addToTextRefs}
          className="font-anton absolute top-[40%] left-[15%] text-[20vw] leading-none text-white select-none z-30 drop-shadow-[10px_10px_0_rgba(255,0,0,1)]"
          style={{ WebkitTextStroke: '3px red', transform: 'skewX(-10deg)' }}
        >
          AWARD
        </h1>

        {/* HUGE TEXT 4 - Bottom Right - "WINNING" */}
        <h1 
          ref={addToTextRefs}
          className="font-anton absolute bottom-[-5%] right-[10%] text-[16vw] leading-none text-red-600 mix-blend-multiply select-none z-40 opacity-90"
          style={{ transform: 'rotate(-3deg) skewY(5deg)' }}
        >
          WINNING
        </h1>

        {/* HUGE TEXT 5 - Bottom Left - "DESIGN" */}
        <h1 
          ref={addToTextRefs}
          className="font-anton absolute bottom-[10%] left-[-5%] text-[14vw] leading-none text-transparent select-none z-10 opacity-50"
          style={{ WebkitTextStroke: '2px red', transform: 'rotate(10deg)' }}
        >
          DESIGN
        </h1>
        
        {/* HUGE TEXT 6 - Overlay - "2024" */}
        <h1 
          ref={addToTextRefs}
          className="font-anton absolute top-[20%] left-[40%] text-[25vw] leading-none text-red-100 mix-blend-multiply select-none z-0 pointer-events-none opacity-40"
          style={{ transform: 'rotate(15deg)' }}
        >
          2024
        </h1>

         {/* HUGE TEXT 7 - Overlay - "STUDIO" */}
        <h1 
          ref={addToTextRefs}
          className="font-anton absolute top-[60%] right-[30%] text-[10vw] leading-none text-red-600 mix-blend-overlay select-none z-50"
          style={{ transform: 'rotate(-15deg)' }}
        >
          STUDIO
        </h1>

      </div>
    </div>
  );
};

export default HeroSection;
