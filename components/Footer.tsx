
import React from 'react';
import { NAV_LINKS, SOCIAL_LINKS } from '../constants';

const Footer: React.FC = () => {
    const scrollToSection = (id: string) => {
        document.getElementById(id.substring(1))?.scrollIntoView({ behavior: 'smooth' });
    };

  return (
    <footer className="bg-black/30 relative py-12">
      <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/dark-matter.png')] opacity-5"></div>
      <div className="container mx-auto px-6 text-center text-gray-400 relative">
        <div className="font-tangerine text-5xl text-amber-300 mb-4">
          SP Arts
        </div>
        <ul className="flex justify-center flex-wrap gap-x-8 gap-y-2 mb-8">
          {NAV_LINKS.map((link) => (
            <li key={`footer-${link.name}`}>
              <a 
                href={link.href}
                onClick={(e) => { e.preventDefault(); scrollToSection(link.href); }}
                className="hover:text-amber-300 transition-colors"
              >
                {link.name}
              </a>
            </li>
          ))}
        </ul>
        <div className="flex justify-center space-x-6 mb-8">
          {SOCIAL_LINKS.map((link) => (
            <a
              key={link.name}
              href={link.href}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={link.name}
              className="text-gray-400 hover:text-amber-300 transition-transform duration-300 hover:scale-125"
            >
              {link.icon}
            </a>
          ))}
        </div>
        <p className="text-sm">
          &copy; {new Date().getFullYear()} SP Arts. All Rights Reserved.
        </p>
      </div>
    </footer>
  );
};

export default Footer;
