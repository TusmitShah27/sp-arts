

import React from 'react';
import { useScrollAnimation } from '../hooks/useScrollAnimation';

const Achievements: React.FC = () => {
  const [ref, isVisible] = useScrollAnimation<HTMLDivElement>();

  return (
    <section id="achievements" className="py-24 bg-[#2d3a32]">
      <div ref={ref} className="container mx-auto px-6 text-center">
        <div className={`transition-all duration-1000 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}>
          <h2 className="text-4xl md:text-5xl font-tangerine text-amber-300 mb-4 text-glow-amber">
            Nationally Recognized
          </h2>
          <p className="max-w-3xl mx-auto text-lg text-gray-300 mb-12">
            Recognized by Limca Book of Records for Excellence in Leaf Arts
          </p>
        </div>
        
        <div className="relative inline-block" style={{ perspective: '1200px' }}>
           <style>{`
            @keyframes spotlight {
              0% { background-position: 0% 50%; }
              50% { background-position: 100% 50%; }
              100% { background-position: 0% 50%; }
            }
            .spotlight-bg {
                background: radial-gradient(circle at 50% 50%, rgba(252, 211, 77, 0.1), transparent 70%);
                background-size: 200% 200%;
                animation: spotlight 10s ease infinite;
            }
           `}</style>
          <div className={`spotlight-bg absolute -inset-20 blur-3xl rounded-full transition-opacity duration-1000 delay-500 ${isVisible ? 'opacity-100' : 'opacity-0'}`}></div>
          <div
            className={`relative rounded-lg shadow-2xl shadow-black/60 transition-transform duration-1000 ${isVisible ? 'rotate-x-0 rotate-y-0' : 'rotate-x-15 rotate-y-15'}`}
            style={{ transformStyle: 'preserve-3d', transform: isVisible ? 'rotateY(5deg) rotateX(2deg)' : 'rotateY(25deg) rotateX(15deg) translateZ(-50px)' }}
          >
            <img 
              src="https://picsum.photos/seed/limca/800/600" 
              alt="Limca Book of Records Certificate" 
              className="rounded-lg border-4 border-amber-800/50"
            />
          </div>
        </div>
      </div>
    </section>
  );
};

export default Achievements;