import React, { useRef, useLayoutEffect } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

const projects = [
  { id: '01', title: 'DIGITAL', subtitle: 'REVOLUTION', type: 'WEB', rotation: 5, color: 'bg-red-600' },
  { id: '02', title: 'ABSTRACT', subtitle: 'REALITY', type: 'BRANDING', rotation: -5, color: 'bg-red-500' },
  { id: '03', title: 'FUTURE', subtitle: 'VISION', type: 'DESIGN', rotation: 3, color: 'bg-red-700' },
  { id: '04', title: 'CHAOS', subtitle: 'THEORY', type: 'MOTION', rotation: -3, color: 'bg-red-800' },
];

const WorkSection: React.FC = () => {
  const containerRef = useRef<HTMLDivElement>(null);
  const sliderRef = useRef<HTMLDivElement>(null);

  useLayoutEffect(() => {
    const ctx = gsap.context(() => {
      
      const slider = sliderRef.current;
      if (!slider) return;

      const totalProjects = projects.length;
      
      // Horizontal Scroll Animation
      gsap.to(slider, {
        xPercent: -100 * (totalProjects - 1) / totalProjects,
        ease: "none",
        scrollTrigger: {
          trigger: containerRef.current,
          pin: true,
          scrub: 1,
          snap: 1 / (totalProjects - 1),
          // Adjust the duration of the scroll (how long you have to scroll to get to the end)
          end: () => "+=" + slider.offsetWidth,
        }
      });

    }, containerRef);

    return () => ctx.revert();
  }, []);

  return (
    <div ref={containerRef} className="relative w-full h-screen overflow-hidden bg-white">
      
      {/* Horizontal Slider Container */}
      <div 
        ref={sliderRef} 
        className="flex h-full w-[400%]"
      >
        {projects.map((project, i) => (
          <div 
            key={project.id}
            className="w-screen h-full flex-shrink-0 relative flex items-center justify-center border-r border-red-100/50"
          >
            {/* Background Shape */}
            <div 
              className={`absolute w-[50vw] h-[50vw] rounded-full mix-blend-multiply filter blur-[100px] opacity-20 ${project.color}`}
              style={{ 
                top: i % 2 === 0 ? '10%' : 'auto', 
                bottom: i % 2 !== 0 ? '10%' : 'auto',
                left: i % 2 === 0 ? '10%' : 'auto', 
                right: i % 2 !== 0 ? '10%' : 'auto',
                transform: `scale(${1 + Math.random() * 0.5})`
              }} 
            />

            {/* Huge Number Background */}
            <div 
              className="absolute top-10 left-10 text-[25vw] font-anton text-transparent leading-none select-none z-0 opacity-10"
              style={{ WebkitTextStroke: '2px red' }}
            >
              {project.id}
            </div>

            {/* Main Content */}
            <div 
              className="relative z-10 flex flex-col items-center justify-center pointer-events-none"
              style={{ transform: `rotate(${project.rotation}deg)` }}
            >
              {/* Title Group */}
              <div className="relative">
                <h2 className="font-anton text-[15vw] leading-[0.8] text-red-600 mix-blend-multiply relative z-10">
                  {project.title}
                </h2>
                <h2 
                  className="font-anton text-[15vw] leading-[0.8] text-transparent absolute top-0 left-2 z-0 opacity-50"
                  style={{ WebkitTextStroke: '2px red' }}
                >
                  {project.title}
                </h2>
              </div>
              
              <h2 className="font-anton text-[12vw] leading-[0.8] text-black mix-blend-overlay ml-[10vw] mt-[-2vw]">
                {project.subtitle}
              </h2>

              {/* Tag */}
              <div className="mt-10 bg-red-600 text-white font-anton text-2xl px-8 py-3 -skew-x-12 hover:bg-black transition-colors duration-300 pointer-events-auto cursor-pointer">
                VIEW {project.type}
              </div>
            </div>

            {/* Decorative Lines */}
             <div className="absolute top-[20%] right-[10%] w-[20vw] h-px bg-red-400 rotate-45" />
             <div className="absolute bottom-[20%] left-[10%] w-[20vw] h-px bg-red-400 -rotate-45" />
             
          </div>
        ))}
      </div>
      
      {/* "SELECTED WORKS" Fixed Label */}
      <div className="absolute top-10 right-10 z-50 mix-blend-difference pointer-events-none">
         <h3 className="font-anton text-white text-2xl tracking-widest border-b-2 border-red-500 pb-1">SELECTED WORKS</h3>
      </div>
      
      {/* Progress Indicator (simple) */}
      <div className="absolute bottom-10 right-10 z-50 mix-blend-difference pointer-events-none flex gap-2">
         {projects.map((p) => (
           <div key={p.id} className="w-3 h-3 bg-red-500 rounded-full opacity-50"></div>
         ))}
      </div>
    </div>
  );
};

export default WorkSection;
