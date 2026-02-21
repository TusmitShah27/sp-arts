

import React from 'react';

const RotatingLeafArt: React.FC = () => {
  return (
    <div className="relative w-64 h-80 md:w-80 md:h-96" style={{ perspective: '1000px' }}>
      <style>{`
        @keyframes rotateY {
          0% { transform: rotateY(0deg); }
          100% { transform: rotateY(360deg); }
        }
        .leaf-art-container {
          transform-style: preserve-3d;
          animation: rotateY 15s linear infinite;
        }
        .leaf-art-image {
          filter: drop-shadow(0 25px 25px rgb(0 0 0 / 0.5));
        }
      `}</style>
      <div className="leaf-art-container absolute w-full h-full">
        <img
          src="https://picsum.photos/seed/leafart/600/800"
          alt="Carved Leaf Art"
          className="leaf-art-image absolute w-full h-full object-cover"
        />
      </div>
    </div>
  );
};

const Hero: React.FC = () => {

  const scrollToContact = () => {
    document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section id="home" className="min-h-screen flex items-center justify-center relative pt-20">
      <div className="container mx-auto px-6 flex flex-col md:flex-row items-center justify-between">
        <div className="text-center md:text-left md:w-1/2 mb-10 md:mb-0">
          <h1 className="font-tangerine text-6xl md:text-8xl text-amber-300 mb-4 text-glow-amber">
            SP Arts
          </h1>
          <h2 className="text-2xl md:text-4xl text-gray-200 mb-2 font-semibold tracking-wide">
            The Art of Sacred Leaves
          </h2>
          <p className="text-lg md:text-xl text-gray-300 italic">
            Turning Nature into Timeless Art
          </p>
          <button 
            onClick={scrollToContact}
            className="mt-8 px-8 py-3 bg-amber-400 text-gray-900 font-bold rounded-full hover:bg-amber-300 transition-all duration-300 transform hover:scale-105 shadow-lg shadow-amber-500/20 animate-pulse-subtle"
          >
            Contact for Orders
          </button>
        </div>
        <div className="md:w-1/2 flex justify-center items-center">
          <RotatingLeafArt />
        </div>
      </div>
    </section>
  );
};

export default Hero;