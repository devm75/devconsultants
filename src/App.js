import React, { useEffect, useState } from 'react';
import './App.css';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import StartHere from './components/StartHere';
import About from './components/About';
import Strengths from './components/Strengths';
import Services from './components/Services';
import Work from './components/Work';
import Skills from './components/Skills';
import Process from './components/Process';
import Testimonials from './components/Testimonials';
import Faq from './components/Faq';
import Contact from './components/Contact';
import Footer from './components/Footer';
import Icon from './components/Icon';
import { useReveal } from './hooks/useReveal';

function App() {
  useReveal();
  const [showTop, setShowTop] = useState(false);

  useEffect(() => {
    const onScroll = () => setShowTop(document.documentElement.scrollTop > 500);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <div className="App">
      <a href="#main-content" className="skip-link">
        Skip to content
      </a>
      <Navbar />
      <main id="main-content">
        <Hero />
        <StartHere />
        <About />
        <Strengths />
        <Services />
        <Work />
        <Skills />
        <Process />
        <Testimonials />
        <Faq />
        <Contact />
      </main>
      <Footer />

      <button
        type="button"
        className={`back-to-top ${showTop ? 'back-to-top--visible' : ''}`}
        onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
        aria-label="Back to top"
      >
        <Icon name="arrowUp" size={19} />
      </button>
    </div>
  );
}

export default App;
