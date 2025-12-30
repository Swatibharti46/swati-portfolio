
import React, { useEffect } from 'react';
import Header from './components/Header';
import About from './components/About';
import Experience from './components/Experience';
import Projects from './components/Projects';
import Skills from './components/Skills';
import Certifications from './components/Certifications';
import Contact from './components/Contact';
import Footer from './components/Footer';
import { portfolioData } from './constants/data';

const App: React.FC = () => {
  useEffect(() => {
    const spotlight = document.querySelector('.spotlight');
    if (!spotlight) return;

    const handleMouseMove = (event: MouseEvent) => {
      (spotlight as HTMLElement).style.background = `radial-gradient(600px at ${event.clientX}px ${event.clientY}px, rgba(29, 78, 216, 0.15), transparent 80%)`;
    };
    
    window.addEventListener('mousemove', handleMouseMove);
    
    return () => {
      window.removeEventListener('mousemove', handleMouseMove);
    };
  }, []);

  return (
    <div className="relative">
      <div className="spotlight pointer-events-none fixed inset-0 z-30 transition duration-300 lg:absolute" />
      <div className="mx-auto min-h-screen max-w-screen-xl px-6 py-12 font-sans md:px-12 md:py-20 lg:px-24 lg:py-0">
        <div className="lg:flex lg:justify-between lg:gap-4">
          <Header
            name={portfolioData.name}
            title={portfolioData.title}
            navLinks={portfolioData.navLinks}
            socials={portfolioData.socials}
          />
          <main id="content" className="pt-24 lg:w-1/2 lg:py-24">
            <About about={portfolioData.about} />
            <Experience experiences={portfolioData.experiences} />
            <Projects projects={portfolioData.projects} />
            <Skills skills={portfolioData.skills} coursework={portfolioData.coursework} />
            <Certifications certifications={portfolioData.certifications} />
            <Contact contact={portfolioData.contact} socials={portfolioData.socials} />
            <Footer />
          </main>
        </div>
      </div>
    </div>
  );
};

export default App;
