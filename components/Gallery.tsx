

import React, { useState, useMemo } from 'react';
import { GALLERY_ITEMS } from '../constants';
import { GalleryCategory } from '../types';
import { useScrollAnimation } from '../hooks/useScrollAnimation';

const Gallery: React.FC = () => {
  const [activeCategory, setActiveCategory] = useState<GalleryCategory | 'All'>('All');
  const [ref, isVisible] = useScrollAnimation<HTMLDivElement>();

  const filteredItems = useMemo(() => {
    if (activeCategory === 'All') {
      return GALLERY_ITEMS;
    }
    return GALLERY_ITEMS.filter(item => item.category === activeCategory);
  }, [activeCategory]);

  const categories: (GalleryCategory | 'All')[] = ['All', ...Object.values(GalleryCategory)];

  return (
    <section id="gallery" className="py-20 bg-[#1a2e24]/50">
      <div ref={ref} className="container mx-auto px-6">
        <div className={`transition-opacity duration-1000 ${isVisible ? 'opacity-100' : 'opacity-0'}`}>
            <h2 className="text-4xl md:text-5xl font-tangerine text-center text-amber-300 mb-12 text-glow-amber">
                Our Masterpieces
            </h2>
            <div className="flex justify-center flex-wrap gap-2 md:gap-4 mb-12">
            {categories.map(category => (
                <button
                key={category}
                onClick={() => setActiveCategory(category)}
                className={`px-4 py-2 text-sm md:text-base font-semibold rounded-full transition-all duration-300 border-2 ${
                    activeCategory === category
                    ? 'bg-amber-400 text-gray-900 border-amber-400'
                    : 'bg-transparent text-amber-300 border-amber-300/50 hover:bg-amber-300/10'
                }`}
                >
                {category}
                </button>
            ))}
            </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
          {filteredItems.map((item, index) => (
            <div
              key={item.id}
              className={`transition-all duration-700 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}
              style={{ transitionDelay: `${index * 100}ms` }}
            >
              <div 
                className="group relative overflow-hidden rounded-lg shadow-lg shadow-black/50 cursor-pointer transition-all duration-300 hover:translate-y-[-8px] hover:scale-[1.03] hover:shadow-xl"
                style={{ perspective: '1000px' }}
              >
                <img
                  src={item.imageUrl}
                  alt={item.title}
                  className="w-full h-96 object-cover transition-transform duration-500 group-hover:scale-110"
                />
                <div 
                  className="absolute inset-0 bg-black/70 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-500"
                  style={{ transform: 'translateZ(50px)' }}
                >
                  <h3 className="text-xl font-bold text-amber-200">{item.title}</h3>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Gallery;