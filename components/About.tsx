

import React from 'react';
import { useScrollAnimation } from '../hooks/useScrollAnimation';

const About: React.FC = () => {
  const [ref, isVisible] = useScrollAnimation<HTMLDivElement>();

  return (
    <section id="about" className="py-20 bg-[#1a2e24]/50">
      <div ref={ref} className={`container mx-auto px-6 transition-all duration-1000 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}>
        <h2 className="text-4xl md:text-5xl font-tangerine text-center text-amber-300 mb-12 text-glow-amber">
          Our Story in Every Leaf
        </h2>
        <div className="flex flex-col md:flex-row items-center gap-12">
          <div className="md:w-1/2 text-lg text-gray-300 leading-relaxed">
            <p className="mb-4">
              At SP Arts, we practice the delicate and ancient art of leaf carving. Each piece is meticulously handcrafted from a naturally dried Sacred Fig (Peepal) tree leaf, transforming it into a unique masterpiece.
            </p>
            <p>
              We can carve any custom photo, design, or religious figure you desire, creating a personalized and timeless gift. These intricate creations are then preserved and beautifully framed to last a lifetime.
            </p>
          </div>
          <div className="md:w-1/2 grid grid-cols-2 gap-4" style={{ perspective: '1000px' }}>
            <div className={`transition-transform duration-1000 delay-200 hover:translate-y-[-8px] hover:scale-[1.03] hover:shadow-3xl ${isVisible ? 'rotate-y-0' : 'rotate-y-90'}`} style={{ transformStyle: 'preserve-3d' }}>
              <img src="https://picsum.photos/seed/woodframe/500/500" alt="Wooden Frame Art" className="rounded-lg shadow-2xl shadow-black/50 transition-shadow duration-300" />
              <p className="text-center mt-2 font-semibold">Wooden Frame</p>
            </div>
            <div className={`transition-transform duration-1000 delay-500 hover:translate-y-[-8px] hover:scale-[1.03] hover:shadow-3xl ${isVisible ? 'rotate-y-0' : 'rotate-y-90'}`} style={{ transformStyle: 'preserve-3d' }}>
              <img src="https://picsum.photos/seed/discoframe/500/500" alt="Disco Frame Art" className="rounded-lg shadow-2xl shadow-black/50 transition-shadow duration-300" />
              <p className="text-center mt-2 font-semibold">Disco Frame</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;