import { useEffect, useState } from 'react';
import { ArrowUp } from 'lucide-react';
import About from './components/About';
import Contact from './components/Contact';
import Footer from './components/Footer';
import Hero from './components/Hero';
import Nav from './components/Nav';
import Projects from './components/Projects';
import Skills from './components/Skills';
import { useActiveSection, useReveal } from './hooks';

const sectionIds = ['home', 'about', 'experience', 'skills', 'projects', 'contact'];

export default function App() {
  const active = useActiveSection(sectionIds);
  const [showTop, setShowTop] = useState(false);
  useReveal();

  useEffect(() => {
    // The page renders after the browser tries to jump to #section, so jump again once mounted.
    const id = window.location.hash.slice(1);
    if (id) requestAnimationFrame(() => document.getElementById(id)?.scrollIntoView());
    const onScroll = () => setShowTop(window.scrollY > 500);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <>
      <a href="#about" className="sr-only z-50 rounded-full bg-white px-4 py-2 font-semibold text-black focus:not-sr-only focus:fixed focus:left-4 focus:top-4">
        Skip to content
      </a>
      <Nav active={active} />
      <main>
        <Hero />
        <About />
        <Skills />
        <Projects />
        <Contact />
      </main>
      <Footer />
      <button
        onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
        aria-label="Back to top"
        tabIndex={showTop ? 0 : -1}
        className={`fixed bottom-6 right-6 z-30 grid h-12 w-12 place-items-center rounded-full bg-white text-black shadow-[0_8px_25px_rgb(0_0_0/.5)] transition duration-300 hover:-translate-y-1 ${
          showTop ? 'opacity-100' : 'pointer-events-none translate-y-4 opacity-0'
        }`}
      >
        <ArrowUp size={20} />
      </button>
    </>
  );
}
