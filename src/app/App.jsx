import React, { useEffect } from 'react';
import CustomCursor from '../components/feedback/CustomCursor';
import Navbar from '../components/layout/Navbar';
import Footer from '../components/layout/Footer';
import Hero from '../sections/Hero/Hero';
import About from '../sections/About/About';
import Skills from '../sections/Skills/Skills';
import Projects from '../sections/Projects/Projects';
import Experience from '../sections/Experience/Experience';
import Education from '../sections/Education/Education';
import Contact from '../sections/Contact/Contact';
import PortfolioChat from '../components/chat/PortfolioChat';

export default function App() {
  useEffect(() => {
    document.dispatchEvent(new Event('portfolio:ready'));
  }, []);

  return (
    <div className="min-h-screen bg-[#080c12] text-slate-100 flex flex-col selection:bg-terracotta-500 selection:text-[#0B1018] relative">
      {/* Decorative cursor ring for fine-pointer devices */}
      <CustomCursor />

      {/* Fixed Top Navigation */}
      <Navbar />

      {/* Main Page Content */}
      <main className="flex-grow">
        <Hero />
        <About />
        <Skills />
        <Projects />
        <Experience />
        <Education />
        <Contact />
      </main>

      {/* Site Footer */}
      <Footer />
      <PortfolioChat />
    </div>
  );
}
