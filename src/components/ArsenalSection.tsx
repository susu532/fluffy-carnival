import React, { useRef, useLayoutEffect } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

const services = [
  { name: "STRATEGY", color: "text-red-600", stroke: false },
  { name: "BRANDING", color: "text-transparent", stroke: true },
  { name: "WEB GL", color: "text-black", stroke: false },
  { name: "REACT", color: "text-red-500", stroke: false },
  { name: "GSAP", color: "text-transparent", stroke: true },
  { name: "MOTION", color: "text-red-700", stroke: false },
  { name: "UX/UI", color: "text-black", stroke: false },
  { name: "CREATIVE", color: "text-red-600", stroke: false },
  { name: "DEV", color: "text-transparent", stroke: true },
  { name: "3D", color: "text-red-800", stroke: false },
  { name: "DESIGN", color: "text-black", stroke: false },
  { name: "AWARD", color: "text-red-500", stroke: true },
];

const ArsenalSection: React.FC = () => {
  const containerRef = useRef<HTMLDivElement>(null);
  const titleRef = useRef<HTMLHeadingElement>(null);
  const itemsRef = useRef<(HTMLDivElement | null)[]>([]);

  // Reset refs on each render to avoid duplicates
  itemsRef.current = [];

  const addToItemsRef = (el: HTMLDivElement | null) => {
    if (el && !itemsRef.current.includes(el)) {
      itemsRef.current.push(el);
    }
  };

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

      // 1. Initial State: Title Visible, Items Hidden in Center
      // (Handled by CSS/fromTo)

      // 2. Animation: Title zooms out/fades, Items explode
      
      // Title Animation
      tl.to(titleRef.current, {
        scale: 10,
        opacity: 0,
        duration: 1,
        ease: "power2.inOut"
      }, 0);

      // Items Explosion
      itemsRef.current.forEach((item, i) => {
        // Calculate random chaotic positions using VW/VH to ensure they leave the center
        const angle = (i / itemsRef.current.length) * Math.PI * 2 + (Math.random() * 0.5);
        const distance = 40 + Math.random() * 40; // 40vw to 80vw distance
        
        const xDir = Math.cos(angle) * distance;
        const yDir = Math.sin(angle) * distance;

        tl.fromTo(item, 
          {
            x: 0,
            y: 0,
            scale: 0,
            rotation: 0,
            opacity: 0,
          },
          {
            x: `${xDir}vw`,
            y: `${yDir}vh`,
            scale: Math.random() * 1.5 + 0.5,
            rotation: Math.random() * 180 - 90,
            opacity: 1,
            duration: 1,
            ease: "power4.out",
          }, 
          0.1 // Slight delay after title starts zooming
        );
      });

    }, containerRef);

    return () => ctx.revert();
  }, []);

  return (
    <div ref={containerRef} className="relative w-full h-screen bg-white overflow-hidden">
      
      {/* Centered Content */}
      <div className="absolute inset-0 flex items-center justify-center">
        
        {/* Background Chaos Circle */}
        <div className="absolute w-[60vw] h-[60vw] rounded-full border-[2px] border-red-100 opacity-30 animate-spin-slow pointer-events-none" />
        <div className="absolute w-[40vw] h-[40vw] rounded-full border-[1px] border-red-200 opacity-40 animate-reverse-spin pointer-events-none" />

        {/* Central Title */}
        <h2 
          ref={titleRef} 
          className="font-anton text-[15vw] leading-[0.85] text-center text-black z-50 mix-blend-exclusion select-none pointer-events-none"
        >
          THE<br/>ARSENAL
        </h2>

        {/* Exploding Items Container */}
        <div className="absolute inset-0 flex items-center justify-center pointer-events-none z-40">
          {services.map((service, i) => (
            <div
              key={i}
              ref={addToItemsRef}
              className={`absolute flex items-center justify-center ${service.color} mix-blend-multiply origin-center`}
            >
              <span 
                className="font-anton text-[8vw] whitespace-nowrap"
                style={service.stroke ? { WebkitTextStroke: '1px red' } : {}}
              >
                {service.name}
              </span>
            </div>
          ))}
        </div>
      </div>
      
    </div>
  );
};

export default ArsenalSection;
