

import React from 'react';
import { LeafSVG } from '../constants';

const FloatingLeaves: React.FC = () => {
  const leafCount = 25; // Increased leaf count
  const leaves = Array.from({ length: leafCount }).map((_, i) => {
    const style = {
      left: `${Math.random() * 100}vw`,
      top: `${Math.random() * 100}vh`,
      animationDuration: `${Math.random() * 15 + 10}s`, // Broader duration range
      animationDelay: `${Math.random() * 15}s`, // Broader delay range
      transform: `scale(${Math.random() * 0.5 + 0.2}) rotate(${Math.random() * 360}deg)`, // Wider scale range
      opacity: Math.random() * 0.4 + 0.1,
    };
    return { id: i, style };
  });

  return (
    <>
      <style>{`
        @keyframes float-complex {
          0% { transform: translateY(0) translateX(0) rotate(0deg) scale(var(--scale, 1)); opacity: var(--opacity, 0.3); }
          25% { transform: translateY(-15px) translateX(10px) rotate(90deg) scale(var(--scale, 1)); }
          50% { transform: translateY(0) translateX(0) rotate(180deg) scale(var(--scale, 1)); }
          75% { transform: translateY(15px) translateX(-10px) rotate(270deg) scale(var(--scale, 1)); }
          100% { transform: translateY(0) translateX(0) rotate(360deg) scale(var(--scale, 1)); opacity: var(--opacity, 0.3); }
        }
        .floating-leaf {
          position: absolute;
          animation-name: float-complex;
          animation-timing-function: ease-in-out;
          animation-iteration-count: infinite;
          z-index: 0;
        }
      `}</style>
      <div className="fixed top-0 left-0 w-full h-full pointer-events-none">
        {leaves.map((leaf) => (
          <div
            key={leaf.id}
            className="floating-leaf text-green-300/20"
            style={{
              ...leaf.style,
              '--scale': leaf.style.transform.match(/scale\((.*?)\)/)?.[1] || '1',
              '--opacity': leaf.style.opacity,
            } as React.CSSProperties} // Cast to React.CSSProperties to allow custom CSS variables
          >
            <LeafSVG className="w-16 h-16" /> {/* Explicit size for SVG within */}
          </div>
        ))}
      </div>
    </>
  );
};

export default FloatingLeaves;