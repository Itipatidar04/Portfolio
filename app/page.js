'use client';
import { useState, useCallback } from 'react';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import BootLoader from './components/BootLoader';
import Hero from './sections/Hero';
import About from './sections/About';
import Skills from './sections/Skills';
import Projects from './sections/Projects';
import Experience from './sections/Experience';
import Contact from './sections/Contact';

export default function Home() {
  const [booted, setBooted] = useState(false);
  const handleBooted = useCallback(() => setBooted(true), []);

  return (
    <>
      {/* Boot animation — sits on top, fades away */}
      <BootLoader onDone={handleBooted} />

      {/* Grid background */}
      <div className="grid-bg" />

      {/* Main site — fades in after boot */}
      <div
        style={{
          opacity: booted ? 1 : 0,
          transform: booted ? 'translateY(0)' : 'translateY(10px)',
          transition: 'opacity 0.6s ease, transform 0.6s ease',
        }}
      >
        <Navbar />
        <main>
          <Hero />
          <About />
          <Skills />
          <Projects />
          <Experience />
          <Contact />
        </main>
        <Footer />
      </div>
    </>
  );
}
