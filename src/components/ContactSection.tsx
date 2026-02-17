import React, { useRef, useLayoutEffect } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

const ContactSection: React.FC = () => {
  const containerRef = useRef<HTMLDivElement>(null);
  const wipeRef = useRef<HTMLDivElement>(null);
  const textBeforeRef = useRef<HTMLDivElement>(null);
  const textAfterRef = useRef<HTMLDivElement>(null);

  useLayoutEffect(() => {
    const ctx = gsap.context(() => {
      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: containerRef.current,
          start: "top top",
          end: "+=150%",
          pin: true,
          scrub: 1,
        }
      });

      // 1. Initial: "SEEN ENOUGH?" is visible on White.
      // 2. Wipe: Red Circle expands from bottom/center
      tl.to(wipeRef.current, {
        clipPath: "circle(150% at 50% 100%)", // Expands to cover screen
        duration: 1,
        ease: "power2.inOut",
      });

      // 3. Text Transitions
      // Fade out "SEEN ENOUGH" slightly before wipe completes
      tl.to(textBeforeRef.current, {
        opacity: 0,
        y: -100,
        scale: 0.8,
        duration: 0.5,
      }, 0);

      // Reveal "LETS BUILD" inside the Red Wipe
      tl.fromTo(textAfterRef.current, 
        { opacity: 0, y: 100, scale: 1.2 },
        { opacity: 1, y: 0, scale: 1, duration: 0.5 },
        0.5
      );

      // Chaotically animate the email parts
      const emailParts = document.querySelectorAll(".email-part");
      emailParts.forEach((part) => {
        tl.fromTo(part,
          { x: (Math.random() - 0.5) * 200, y: 100, rotation: (Math.random() - 0.5) * 90 },
          { x: 0, y: 0, rotation: 0, duration: 0.5, ease: "back.out(1.7)" },
          0.7
        );
      });

    }, containerRef);

    return () => ctx.revert();
  }, []);

  return (
    <div ref={containerRef} className="relative w-full h-screen bg-white overflow-hidden">
      
      {/* LAYER 1: BEFORE WIPE (White Background) */}
      <div 
        ref={textBeforeRef}
        className="absolute inset-0 flex flex-col items-center justify-center z-10"
      >
        <h2 className="font-anton text-[15vw] leading-[0.8] text-black mix-blend-exclusion">
          SEEN
        </h2>
        <h2 
          className="font-anton text-[15vw] leading-[0.8] text-transparent"
          style={{ WebkitTextStroke: '3px black' }}
        >
          ENOUGH?
        </h2>
         <div className="mt-10 animate-bounce">
            <svg className="w-10 h-10 text-black" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 14l-7 7m0 0l-7-7m7 7V3"></path></svg>
        </div>
      </div>

      {/* LAYER 2: THE WIPE (Red Background) */}
      <div 
        ref={wipeRef}
        className="absolute inset-0 bg-red-600 z-20 flex flex-col items-center justify-center"
        style={{ clipPath: "circle(0% at 50% 100%)" }} // Start hidden at bottom center
      >
        
        {/* Background Chaos Lines inside Red */}
        <div className="absolute top-0 left-0 w-full h-full pointer-events-none opacity-20">
             <div className="absolute top-[10%] left-[5%] w-[90%] h-px bg-white rotate-3"></div>
             <div className="absolute bottom-[20%] right-[5%] w-[90%] h-px bg-white -rotate-3"></div>
             <div className="absolute top-[50%] left-[50%] w-[50vw] h-[50vw] border border-white rounded-full -translate-x-1/2 -translate-y-1/2 opacity-20"></div>
        </div>

        {/* CONTENT AFTER WIPE */}
        <div ref={textAfterRef} className="relative z-30 flex flex-col items-center w-full">
          
          <div className="flex flex-col items-center">
             <h2 className="font-anton text-[12vw] leading-[0.8] text-white mix-blend-screen">
              LETS
            </h2>
            <h2 className="font-anton text-[18vw] leading-[0.7] text-black mix-blend-overlay">
              COLLIDE
            </h2>
          </div>

          {/* Huge Chaotic Email Link */}
          <a 
            href="mailto:hello@redchaos.com" 
            className="mt-10 group relative inline-block cursor-none" // Cursor handled by custom cursor, but link works
          >
             <div className="flex flex-wrap justify-center gap-2 font-anton text-[6vw] text-white hover:text-black transition-colors duration-300">
                <span className="email-part inline-block">HELLO</span>
                <span className="email-part inline-block text-black mix-blend-overlay">@</span>
                <span className="email-part inline-block">RED</span>
                <span className="email-part inline-block text-black mix-blend-overlay">CHAOS</span>
                <span className="email-part inline-block">.COM</span>
             </div>
             <div className="h-2 w-full bg-white scale-x-0 group-hover:scale-x-100 transition-transform duration-300 origin-left"></div>
          </a>

          {/* Footer / Socials */}
          <div className="absolute bottom-[-30vh] w-full flex justify-between px-10 text-white font-anton text-2xl uppercase tracking-widest opacity-80">
            <div className="flex gap-10">
                <a href="#" className="hover:text-black hover:line-through">Instagram</a>
                <a href="#" className="hover:text-black hover:line-through">Twitter</a>
                <a href="#" className="hover:text-black hover:line-through">LinkedIn</a>
            </div>
            <div>
                © 2024 RED CHAOS STUDIO
            </div>
          </div>
          
        </div>

      </div>

    </div>
  );
};

export default ContactSection;
