

import React from 'react';
import Header from './components/Header';
import Hero from './components/Hero';
import About from './components/About';
import Achievements from './components/Achievements';
import Gallery from './components/Gallery';
import Contact from './components/Contact';
import Footer from './components/Footer';
import FloatingLeaves from './components/FloatingLeaves';
import BackToTopButton from './components/BackToTopButton';

const App: React.FC = () => {
  return (
    <div className="bg-[#1a2e24] text-gray-200 min-h-screen relative overflow-x-hidden">
      <FloatingLeaves />
      <Header />
      <main className="relative z-10">
        <Hero />
        <About />
        <Achievements />
        <Gallery />
        <Contact />
      </main>
      <Footer />
      <BackToTopButton />
    </div>
  );
};

export default App;