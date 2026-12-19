import Contact from './components/Contact';
import Experience from './components/Experience';
import FeaturedWork from './components/FeaturedWork';
import Footer from './components/Footer';
import Hero from './components/Hero';
import Nav from './components/Nav';
import Projects from './components/Projects';
import Stack from './components/Stack';
import { useActiveSection, useReveal, useTheme } from './hooks';

const sectionIds = ['top', 'work', 'projects', 'experience', 'stack', 'contact'];

export default function App() {
  const { dark, toggle } = useTheme();
  const active = useActiveSection(sectionIds);
  useReveal();

  return (
    <>
      <a href="#work" className="sr-only z-50 rounded-full bg-accent px-4 py-2 text-accent-ink focus:not-sr-only focus:fixed focus:left-4 focus:top-4">
        Skip to content
      </a>
      <Nav active={active} dark={dark} onToggleTheme={toggle} />
      <main>
        <Hero />
        <FeaturedWork />
        <Projects />
        <Experience />
        <Stack />
        <Contact />
      </main>
      <Footer />
    </>
  );
}
